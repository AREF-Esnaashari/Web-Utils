pub trait HashTrait {
    fn digest_bytes(algo: &str, input: &[u8]) -> Vec<u8>;
    fn compute_hash(algo: &str, text: &str) -> String;
}
