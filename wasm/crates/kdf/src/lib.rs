//! Password hashing (bcrypt and Argon2) for the browser. Salts come from the
//! caller (`crypto.getRandomValues`) so the crate needs no randomness source.

use argon2::password_hash::{PasswordHash, PasswordHasher, PasswordVerifier, SaltString};
use argon2::{Algorithm, Argon2, Params, Version};
use wasm_bindgen::prelude::*;

fn err(e: impl core::fmt::Display) -> JsError {
    JsError::new(&e.to_string())
}

/// bcrypt hash in `$2b$` form. `salt` must be 16 bytes; `cost` is 4 to 31.
#[wasm_bindgen(js_name = bcryptHash)]
pub fn bcrypt_hash(password: &str, cost: u32, salt: &[u8]) -> Result<String, JsError> {
    let salt: [u8; 16] = salt.try_into().map_err(|_| err("The salt must be 16 bytes."))?;
    if password.len() > 72 {
        return Err(err("bcrypt only uses the first 72 bytes of a password; shorten it."));
    }
    let parts = bcrypt::hash_with_salt(password, cost, salt).map_err(err)?;
    Ok(parts.format_for_version(bcrypt::Version::TwoB))
}

#[wasm_bindgen(js_name = bcryptVerify)]
pub fn bcrypt_verify(password: &str, hash: &str) -> Result<bool, JsError> {
    bcrypt::verify(password, hash.trim()).map_err(err)
}

/// Argon2 hash as a PHC string. `variant` is "argon2id", "argon2i" or "argon2d".
#[wasm_bindgen(js_name = argon2Hash)]
pub fn argon2_hash(password: &str, salt: &[u8], variant: &str, memory_kib: u32, iterations: u32, parallelism: u32, length: u32) -> Result<String, JsError> {
    let algorithm = match variant {
        "argon2id" => Algorithm::Argon2id,
        "argon2i" => Algorithm::Argon2i,
        "argon2d" => Algorithm::Argon2d,
        _ => return Err(err("Unknown Argon2 variant.")),
    };
    let params = Params::new(memory_kib, iterations, parallelism, Some(length as usize)).map_err(err)?;
    let salt = SaltString::encode_b64(salt).map_err(err)?;
    let hasher = Argon2::new(algorithm, Version::V0x13, params);
    Ok(hasher.hash_password(password.as_bytes(), &salt).map_err(err)?.to_string())
}

#[wasm_bindgen(js_name = argon2Verify)]
pub fn argon2_verify(password: &str, hash: &str) -> Result<bool, JsError> {
    let parsed = PasswordHash::new(hash.trim()).map_err(err)?;
    Ok(Argon2::default().verify_password(password.as_bytes(), &parsed).is_ok())
}

/// AES-256 in CTR mode with a little-endian counter starting at 1, as WinZip AES (AE-2) requires.
#[wasm_bindgen(js_name = aesCtrLe)]
pub fn aes_ctr_le(key: &[u8], data: &[u8]) -> Result<Vec<u8>, JsError> {
    use ctr::cipher::{KeyIvInit, StreamCipher};
    type Ctr = ctr::Ctr128LE<aes::Aes256>;
    if key.len() != 32 {
        return Err(err("The key must be 32 bytes."));
    }
    let mut iv = [0u8; 16];
    iv[0] = 1;
    let mut cipher = Ctr::new(key.into(), &iv.into());
    let mut out = data.to_vec();
    cipher.apply_keystream(&mut out);
    Ok(out)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn aes_ctr_round_trips() {
        let key = [7u8; 32];
        let data = b"hello winzip aes".repeat(5);
        let once = aes_ctr_le(&key, &data).unwrap();
        assert_ne!(once, data);
        assert_eq!(aes_ctr_le(&key, &once).unwrap(), data);
    }

    #[test]
    fn bcrypt_round_trip() {
        let h = bcrypt_hash("hunter2", 4, &[7u8; 16]).unwrap();
        assert!(h.starts_with("$2b$04$"));
        assert!(bcrypt_verify("hunter2", &h).unwrap());
        assert!(!bcrypt_verify("hunter3", &h).unwrap());
    }

    #[test]
    fn argon2_known_answer() {
        let h = argon2_hash("password", b"somesalt", "argon2id", 64, 2, 1, 32).unwrap();
        assert!(h.starts_with("$argon2id$v=19$m=64,t=2,p=1$c29tZXNhbHQ$"));
        assert!(argon2_verify("password", &h).unwrap());
        assert!(!argon2_verify("nope", &h).unwrap());
    }
}
