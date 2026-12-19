use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub struct BruteForceResult {
    pub found: bool,
    pub(crate) password: String,
    pub checked: u32,
}

impl BruteForceResult {
    pub(crate) fn new(found: bool, password: String, checked: u32) -> Self {
        Self {
            found,
            password,
            checked,
        }
    }
}
