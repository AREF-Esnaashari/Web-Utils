use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub struct StrengthResult {
    pub(crate) entropy: f64,
    pub(crate) time_to_crack_seconds: f64,
    pub(crate) time_string: String,
    pub(crate) warnings: String,
}

impl StrengthResult {
    pub(crate) fn new(
        entropy: f64,
        time_to_crack_seconds: f64,
        time_string: String,
        warnings: String,
    ) -> Self {
        Self {
            entropy,
            time_to_crack_seconds,
            time_string,
            warnings,
        }
    }
}
