use crate::types::BruteForceResult;

pub trait BruteForceTrait {
    fn brute_force_batch(
        target_hash_hex: &str,
        algorithm: &str,
        charset_str: &str,
        start_idx: u64,
        batch_size: u32,
    ) -> BruteForceResult;
}
