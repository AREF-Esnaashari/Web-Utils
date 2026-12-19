mod traits;
mod types;
mod utils;

use wasm_bindgen::prelude::*;

use traits::implementations::BruteForce;
use traits::BruteForceTrait;
pub use types::BruteForceResult;

#[wasm_bindgen]
impl BruteForceResult {
    #[wasm_bindgen(getter)]
    pub fn password(&self) -> String {
        self.password.clone()
    }
}

#[wasm_bindgen]
pub struct BruteForceBinding;

#[wasm_bindgen]
impl BruteForceBinding {
    pub fn brute_force_batch(
        target_hash_hex: &str,
        algorithm: &str,
        charset_str: &str,
        start_idx: u64,
        batch_size: u32,
    ) -> BruteForceResult {
        BruteForce::brute_force_batch(
            target_hash_hex,
            algorithm,
            charset_str,
            start_idx,
            batch_size,
        )
    }
}
