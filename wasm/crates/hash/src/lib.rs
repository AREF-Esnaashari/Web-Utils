mod traits;

use wasm_bindgen::prelude::*;

pub use traits::implementations::Hash;
pub use traits::HashTrait;

#[wasm_bindgen]
pub struct HashBinding;

#[wasm_bindgen]
impl HashBinding {
    pub fn compute_hash(algo: &str, text: &str) -> String {
        Hash::compute_hash(algo, text)
    }
}
