use crate::types::StrengthResult;

pub trait PasswordTrait {
    fn generate_password(
        length: usize,
        use_upper: bool,
        use_lower: bool,
        use_numbers: bool,
        use_symbols: bool,
    ) -> String;
    fn generate_passphrase(words_str: &str, num_words: usize, separator: &str) -> String;
    fn check_password_strength(password: &str, hashes_per_second: f64) -> StrengthResult;
    fn check_if_leaked(password: &str, file_content: &str) -> bool;
}
