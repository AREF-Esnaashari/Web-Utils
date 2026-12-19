mod traits;
mod types;
mod utils;

use wasm_bindgen::prelude::*;

use traits::implementations::Password;
use traits::PasswordTrait;
pub use types::StrengthResult;

#[wasm_bindgen]
impl StrengthResult {
    #[wasm_bindgen(getter)]
    pub fn entropy(&self) -> f64 {
        self.entropy
    }

    #[wasm_bindgen(getter)]
    pub fn time_string(&self) -> String {
        self.time_string.clone()
    }

    #[wasm_bindgen(getter)]
    pub fn time_to_crack_seconds(&self) -> f64 {
        self.time_to_crack_seconds
    }

    #[wasm_bindgen(getter)]
    pub fn warnings(&self) -> String {
        self.warnings.clone()
    }
}

#[wasm_bindgen]
pub struct PasswordBinding;

#[wasm_bindgen]
impl PasswordBinding {
    pub fn generate_password(
        length: usize,
        use_upper: bool,
        use_lower: bool,
        use_numbers: bool,
        use_symbols: bool,
    ) -> String {
        Password::generate_password(
            length,
            use_upper,
            use_lower,
            use_numbers,
            use_symbols,
        )
    }

    pub fn generate_passphrase(words_str: &str, num_words: usize, separator: &str) -> String {
        Password::generate_passphrase(words_str, num_words, separator)
    }

    pub fn check_password_strength(password: &str, hashes_per_second: f64) -> StrengthResult {
        Password::check_password_strength(password, hashes_per_second)
    }

    pub fn check_if_leaked(password: &str, file_content: &str) -> bool {
        Password::check_if_leaked(password, file_content)
    }
}
