//! SQLite in the browser: an in-memory database that can be loaded from and
//! exported to a `.sqlite` file, with query results returned as JSON.

use fallible_iterator::FallibleIterator;
use rusqlite::types::ValueRef;
use rusqlite::{Batch, Connection, MAIN_DB};
use serde_json::{Map, Number, Value, json};
use wasm_bindgen::prelude::*;

/// Largest integer a JavaScript number holds exactly; bigger values are returned as strings.
const MAX_SAFE_INTEGER: i64 = 9_007_199_254_740_991;
/// Rows returned per statement before the result is truncated.
const MAX_ROWS: usize = 10_000;

fn to_js_error(err: impl std::fmt::Display) -> JsError {
    JsError::new(&err.to_string())
}

fn cell(value: ValueRef<'_>) -> Value {
    match value {
        ValueRef::Null => Value::Null,
        ValueRef::Integer(i) if (-MAX_SAFE_INTEGER..=MAX_SAFE_INTEGER).contains(&i) => Value::Number(i.into()),
        ValueRef::Integer(i) => Value::String(i.to_string()),
        ValueRef::Real(f) => Number::from_f64(f).map(Value::Number).unwrap_or(Value::Null),
        ValueRef::Text(t) => Value::String(String::from_utf8_lossy(t).into_owned()),
        ValueRef::Blob(b) => {
            let hex: String = b.iter().map(|byte| format!("{byte:02x}")).collect();
            Value::String(format!("x'{hex}'"))
        }
    }
}

/// Runs every statement in `sql` and describes each result as a JSON object.
pub fn execute_batch(conn: &Connection, sql: &str) -> Result<Value, rusqlite::Error> {
    let mut results = Vec::new();
    let mut batch = Batch::new(conn, sql);
    while let Some(mut stmt) = batch.next()? {
        let columns: Vec<String> = stmt.column_names().into_iter().map(str::to_owned).collect();
        if columns.is_empty() {
            let changes = stmt.raw_execute()?;
            results.push(json!({ "columns": [], "rows": [], "changes": changes }));
            continue;
        }
        let mut rows = Vec::new();
        let mut truncated = false;
        let mut query = stmt.raw_query();
        while let Some(row) = query.next()? {
            if rows.len() == MAX_ROWS {
                truncated = true;
                break;
            }
            let values = (0..columns.len()).map(|i| row.get_ref(i).map(cell)).collect::<Result<Vec<_>, _>>()?;
            rows.push(Value::Array(values));
        }
        results.push(json!({ "columns": columns, "rows": rows, "truncated": truncated }));
    }
    Ok(Value::Array(results))
}

/// Lists user tables and views with their column names.
pub fn describe_schema(conn: &Connection) -> Result<Value, rusqlite::Error> {
    let mut stmt = conn.prepare("SELECT name, type FROM sqlite_schema WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY name")?;
    let objects = stmt.query_map([], |r| Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?)))?.collect::<Result<Vec<_>, _>>()?;
    let mut out = Vec::new();
    for (name, kind) in objects {
        let mut info = conn.prepare("SELECT name, type FROM pragma_table_info(?1)")?;
        let columns = info
            .query_map([&name], |r| {
                let mut col = Map::new();
                col.insert("name".into(), Value::String(r.get(0)?));
                col.insert("type".into(), Value::String(r.get(1)?));
                Ok(Value::Object(col))
            })?
            .collect::<Result<Vec<_>, _>>()?;
        out.push(json!({ "name": name, "type": kind, "columns": columns }));
    }
    Ok(Value::Array(out))
}

/// Opens an in-memory copy of a `.sqlite` file after checking its header.
pub fn open_bytes(bytes: &[u8]) -> Result<Connection, String> {
    if bytes.len() < 100 || &bytes[..16] != b"SQLite format 3\0" {
        return Err("This file is not a SQLite database (the header is missing).".into());
    }
    let mut conn = Connection::open_in_memory().map_err(|e| e.to_string())?;
    conn.deserialize_read_exact(MAIN_DB, bytes, bytes.len(), false).map_err(|e| e.to_string())?;
    conn.query_row("SELECT count(*) FROM sqlite_schema", [], |r| r.get::<_, i64>(0)).map_err(|e| format!("The database could not be read: {e}"))?;
    Ok(conn)
}

#[wasm_bindgen]
pub struct SqlBinding {
    conn: Connection,
}

#[wasm_bindgen]
impl SqlBinding {
    /// Opens an empty in-memory database.
    #[wasm_bindgen(constructor)]
    pub fn new() -> Result<SqlBinding, JsError> {
        Ok(SqlBinding { conn: Connection::open_in_memory().map_err(to_js_error)? })
    }

    /// Opens a copy of an existing SQLite database file.
    #[wasm_bindgen(js_name = fromBytes)]
    pub fn from_bytes(bytes: &[u8]) -> Result<SqlBinding, JsError> {
        open_bytes(bytes).map(|conn| SqlBinding { conn }).map_err(to_js_error)
    }

    /// Runs one or more SQL statements and returns a JSON array of results.
    pub fn exec(&self, sql: &str) -> Result<String, JsError> {
        execute_batch(&self.conn, sql).map(|v| v.to_string()).map_err(to_js_error)
    }

    /// Returns a JSON array of tables and views with their columns.
    pub fn schema(&self) -> Result<String, JsError> {
        describe_schema(&self.conn).map(|v| v.to_string()).map_err(to_js_error)
    }

    /// Serialises the database to the bytes of a `.sqlite` file.
    pub fn export(&mut self) -> Result<Vec<u8>, JsError> {
        self.conn.serialize(MAIN_DB).map(|data| data.to_vec()).map_err(to_js_error)
    }

    /// The SQLite library version, e.g. "3.50.4".
    pub fn version() -> String {
        rusqlite::version().to_string()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn runs_batches_and_round_trips_files() {
        let mut db = SqlBinding::new().unwrap();
        let out: Value = serde_json::from_str(
            &db.exec("CREATE TABLE t(id INTEGER, name TEXT, data BLOB); INSERT INTO t VALUES (1, 'a', x'0aff'), (9007199254740993, NULL, NULL); SELECT * FROM t ORDER BY id;").unwrap(),
        )
        .unwrap();
        assert_eq!(out[1]["changes"], 2);
        assert_eq!(out[2]["columns"], json!(["id", "name", "data"]));
        assert_eq!(out[2]["rows"][0], json!([1, "a", "x'0aff'"]));
        assert_eq!(out[2]["rows"][1][0], json!("9007199254740993"));

        let bytes = db.export().unwrap();
        let copy = open_bytes(&bytes).unwrap();
        let schema = describe_schema(&copy).unwrap();
        assert_eq!(schema[0]["name"], "t");
        assert_eq!(schema[0]["columns"].as_array().unwrap().len(), 3);
    }

    #[test]
    fn reports_errors() {
        let db = SqlBinding::new().unwrap();
        assert!(execute_batch(&db.conn, "SELEC 1").is_err());
        assert!(open_bytes(b"not a database").unwrap_err().contains("not a SQLite database"));
    }
}
