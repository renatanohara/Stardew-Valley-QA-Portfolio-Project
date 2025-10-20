// Model: Crop - Todas as queries SQL relacionadas a crops
const { query } = require('../config/database');

class CropModel {
  
  // Buscar todos os crops
  static async findAll() {
    const result = await query('SELECT * FROM crops ORDER BY id');
    return result.rows;
  }

  // Buscar crop por ID
  static async findById(id) {
    const result = await query('SELECT * FROM crops WHERE id = $1', [id]);
    return result.rows[0]; // Retorna undefined se não encontrar
  }

  // Criar novo crop
  static async create(cropData) {
    const { name, season, growth_time, sell_price, buy_price, regrowth_time } = cropData;
    
    const result = await query(
      `INSERT INTO crops (name, season, growth_time, sell_price, buy_price, regrowth_time) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING *`,
      [name, season, growth_time, sell_price, buy_price, regrowth_time || null]
    );
    
    return result.rows[0];
  }

  // Atualizar crop existente
  static async update(id, cropData) {
    const { name, season, growth_time, sell_price, buy_price, regrowth_time } = cropData;
    
    const result = await query(
      `UPDATE crops 
       SET name = $1, season = $2, growth_time = $3, 
           sell_price = $4, buy_price = $5, regrowth_time = $6,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7 
       RETURNING *`,
      [name, season, growth_time, sell_price, buy_price, regrowth_time || null, id]
    );
    
    return result.rows[0]; // Retorna undefined se não encontrar
  }

  // Deletar crop
  static async delete(id) {
    const result = await query(
      'DELETE FROM crops WHERE id = $1 RETURNING *',
      [id]
    );
    
    return result.rows[0]; // Retorna undefined se não encontrar
  }

  // Buscar crops por estação (exemplo de query adicional)
  static async findBySeason(season) {
    const result = await query(
      'SELECT * FROM crops WHERE season = $1 ORDER BY name',
      [season]
    );
    return result.rows;
  }

  // Contar total de crops
  static async count() {
    const result = await query('SELECT COUNT(*) as total FROM crops');
    return parseInt(result.rows[0].total);
  }
}

module.exports = CropModel;