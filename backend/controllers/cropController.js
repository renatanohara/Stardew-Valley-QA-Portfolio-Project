// Controller: Crop - Lógica de negócio dos endpoints
const CropModel = require('../models/cropModel');

class CropController {
  
  // GET /crops - Listar todos os crops
  static async getAll(req, res) {
    try {
      const crops = await CropModel.findAll();
      res.json(crops);
    } catch (error) {
      console.error('Erro ao buscar crops:', error);
      res.status(500).json({ 
        error: 'Erro ao buscar crops',
        message: error.message 
      });
    }
  }

  // GET /crops/:id - Buscar crop por ID
  static async getById(req, res) {
    try {
      const { id } = req.params;
      const crop = await CropModel.findById(id);
      
      if (!crop) {
        return res.status(404).json({ 
          error: 'Crop não encontrado',
          id: parseInt(id)
        });
      }
      
      res.json(crop);
    } catch (error) {
      console.error('Erro ao buscar crop:', error);
      res.status(500).json({ 
        error: 'Erro ao buscar crop',
        message: error.message 
      });
    }
  }

  // POST /crops - Criar novo crop
  static async create(req, res) {
    try {
      const { name, season, growth_time, sell_price, buy_price, regrowth_time } = req.body;
      
      // Validação de campos obrigatórios
      if (!name || !season || !growth_time || sell_price === undefined || buy_price === undefined) {
        return res.status(400).json({ 
          error: 'Campos obrigatórios faltando',
          required: ['name', 'season', 'growth_time', 'sell_price', 'buy_price']
        });
      }

      // Validação de tipos
      if (typeof growth_time !== 'number' || growth_time <= 0) {
        return res.status(400).json({ 
          error: 'growth_time deve ser um número positivo' 
        });
      }

      if (typeof sell_price !== 'number' || sell_price < 0) {
        return res.status(400).json({ 
          error: 'sell_price deve ser um número não negativo' 
        });
      }

      if (typeof buy_price !== 'number' || buy_price < 0) {
        return res.status(400).json({ 
          error: 'buy_price deve ser um número não negativo' 
        });
      }

      // Validação de estação
      const validSeasons = ['Spring', 'Summer', 'Fall', 'Winter', 'All'];
      if (!validSeasons.includes(season)) {
        return res.status(400).json({ 
          error: 'Estação inválida',
          valid: validSeasons
        });
      }
      
      const crop = await CropModel.create(req.body);
      res.status(201).json(crop);
      
    } catch (error) {
      console.error('Erro ao criar crop:', error);
      res.status(500).json({ 
        error: 'Erro ao criar crop',
        message: error.message 
      });
    }
  }

  // PUT /crops/:id - Atualizar crop
  static async update(req, res) {
    try {
      const { id } = req.params;
      
      // Verificar se crop existe
      const existingCrop = await CropModel.findById(id);
      if (!existingCrop) {
        return res.status(404).json({ 
          error: 'Crop não encontrado',
          id: parseInt(id)
        });
      }

      // Validação básica (similar ao create)
      const { season } = req.body;
      if (season) {
        const validSeasons = ['Spring', 'Summer', 'Fall', 'Winter', 'All'];
        if (!validSeasons.includes(season)) {
          return res.status(400).json({ 
            error: 'Estação inválida',
            valid: validSeasons
          });
        }
      }
      
      const crop = await CropModel.update(id, req.body);
      res.json(crop);
      
    } catch (error) {
      console.error('Erro ao atualizar crop:', error);
      res.status(500).json({ 
        error: 'Erro ao atualizar crop',
        message: error.message 
      });
    }
  }

  // DELETE /crops/:id - Deletar crop
  static async delete(req, res) {
    try {
      const { id } = req.params;
      const crop = await CropModel.delete(id);
      
      if (!crop) {
        return res.status(404).json({ 
          error: 'Crop não encontrado',
          id: parseInt(id)
        });
      }
      
      res.json({ 
        message: 'Crop deletado com sucesso', 
        crop 
      });
      
    } catch (error) {
      console.error('Erro ao deletar crop:', error);
      res.status(500).json({ 
        error: 'Erro ao deletar crop',
        message: error.message 
      });
    }
  }

  // GET /crops/season/:season - Buscar por estação (endpoint extra)
  static async getBySeason(req, res) {
    try {
      const { season } = req.params;
      const crops = await CropModel.findBySeason(season);
      res.json(crops);
    } catch (error) {
      console.error('Erro ao buscar crops por estação:', error);
      res.status(500).json({ 
        error: 'Erro ao buscar crops por estação',
        message: error.message 
      });
    }
  }

  // GET /crops/stats - Estatísticas (endpoint extra)
  static async getStats(req, res) {
    try {
      const total = await CropModel.count();
      res.json({ 
        total_crops: total,
        api_version: '1.0.0'
      });
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error);
      res.status(500).json({ 
        error: 'Erro ao buscar estatísticas',
        message: error.message 
      });
    }
  }
}

module.exports = CropController;