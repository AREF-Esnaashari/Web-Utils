use hash::{Hash, HashTrait};

use crate::traits::BruteForceTrait;
use crate::types::BruteForceResult;
use crate::utils::Charset;

pub struct BruteForce;

impl BruteForceTrait for BruteForce {
    fn brute_force_batch(
        target_hash_hex: &str,
        algorithm: &str,
        charset_str: &str,
        start_idx: u64,
        batch_size: u32,
    ) -> BruteForceResult {
        let target = hex::decode(target_hash_hex).unwrap_or_default();
        let charset: Vec<char> = charset_str.chars().collect();

        for i in 0..batch_size {
            let idx = start_idx + i as u64;
            let attempt = Charset::index_to_password(idx, &charset);
            let hash_bytes = Hash::digest_bytes(algorithm, attempt.as_bytes());

            if hash_bytes == target {
                return BruteForceResult::new(true, attempt, i + 1);
            }
        }

        BruteForceResult::new(false, String::new(), batch_size)
    }
}
