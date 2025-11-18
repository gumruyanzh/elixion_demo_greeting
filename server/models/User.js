const pool = require('../config/database');
const { hashPassword } = require('../utils/auth');

class User {
  /**
   * Create a new user
   * @param {Object} userData - User registration data
   * @returns {Promise<Object>} Created user (without password)
   */
  static async create({ email, password, firstName, lastName }) {
    try {
      // Hash the password
      const passwordHash = await hashPassword(password);

      // Insert user into database
      const query = `
        INSERT INTO users (email, password_hash, first_name, last_name)
        VALUES ($1, $2, $3, $4)
        RETURNING id, email, first_name, last_name, created_at, is_active
      `;

      const values = [email.toLowerCase(), passwordHash, firstName, lastName];
      const result = await pool.query(query, values);

      return result.rows[0];
    } catch (error) {
      // Check for unique constraint violation (duplicate email)
      if (error.code === '23505') {
        throw new Error('Email already exists');
      }
      throw error;
    }
  }

  /**
   * Find a user by email
   * @param {string} email - User email
   * @returns {Promise<Object|null>} User object or null
   */
  static async findByEmail(email) {
    try {
      const query = `
        SELECT id, email, password_hash, first_name, last_name, created_at, is_active, last_login
        FROM users
        WHERE email = $1
      `;

      const result = await pool.query(query, [email.toLowerCase()]);
      return result.rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Find a user by ID
   * @param {number} id - User ID
   * @returns {Promise<Object|null>} User object or null
   */
  static async findById(id) {
    try {
      const query = `
        SELECT id, email, first_name, last_name, created_at, is_active, last_login
        FROM users
        WHERE id = $1
      `;

      const result = await pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update user's last login timestamp
   * @param {number} id - User ID
   */
  static async updateLastLogin(id) {
    try {
      const query = `
        UPDATE users
        SET last_login = CURRENT_TIMESTAMP
        WHERE id = $1
      `;

      await pool.query(query, [id]);
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get total user count
   * @returns {Promise<number>} Total number of users
   */
  static async count() {
    try {
      const query = 'SELECT COUNT(*) FROM users';
      const result = await pool.query(query);
      return parseInt(result.rows[0].count, 10);
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;
