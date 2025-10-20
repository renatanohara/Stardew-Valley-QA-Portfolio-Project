// Rotas: Crop - Definição de todas as rotas relacionadas a crops
const express = require('express');
const router = express.Router();
const CropController = require('../controllers/cropController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Crop:
 *       type: object
 *       required:
 *         - name
 *         - season
 *         - growth_time
 *         - sell_price
 *         - buy_price
 *       properties:
 *         id:
 *           type: integer
 *           description: ID auto-gerado do crop
 *         name:
 *           type: string
 *           description: Nome do crop
 *         season:
 *           type: string
 *           enum: [Spring, Summer, Fall, Winter, All]
 *           description: Estação de plantio
 *         growth_time:
 *           type: integer
 *           description: Dias para crescer
 *         buy_price:
 *           type: integer
 *           description: Preço de compra em gold
 *         sell_price:
 *           type: integer
 *           description: Preço de venda em gold
 *         regrowth_time:
 *           type: integer
 *           nullable: true
 *           description: Dias para recrescer (null se não recrescer)
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *       example:
 *         id: 1
 *         name: Parsnip
 *         season: Spring
 *         growth_time: 4
 *         buy_price: 20
 *         sell_price: 35
 *         regrowth_time: null
 */

/**
 * @swagger
 * /crops:
 *   get:
 *     summary: Lista todos os crops
 *     tags: [Crops]
 *     responses:
 *       200:
 *         description: Lista de crops
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Crop'
 */
router.get('/', CropController.getAll);

/**
 * @swagger
 * /crops/stats:
 *   get:
 *     summary: Estatísticas dos crops
 *     tags: [Crops]
 *     responses:
 *       200:
 *         description: Estatísticas
 */
router.get('/stats', CropController.getStats);

/**
 * @swagger
 * /crops/season/{season}:
 *   get:
 *     summary: Busca crops por estação
 *     tags: [Crops]
 *     parameters:
 *       - in: path
 *         name: season
 *         required: true
 *         schema:
 *           type: string
 *           enum: [Spring, Summer, Fall, Winter, All]
 *     responses:
 *       200:
 *         description: Crops da estação
 */
router.get('/season/:season', CropController.getBySeason);

/**
 * @swagger
 * /crops/{id}:
 *   get:
 *     summary: Busca crop por ID
 *     tags: [Crops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Crop encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Crop'
 *       404:
 *         description: Crop não encontrado
 */
router.get('/:id', CropController.getById);

/**
 * @swagger
 * /crops:
 *   post:
 *     summary: Cria novo crop
 *     tags: [Crops]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Crop'
 *     responses:
 *       201:
 *         description: Crop criado
 *       400:
 *         description: Dados inválidos
 */
router.post('/', CropController.create);

/**
 * @swagger
 * /crops/{id}:
 *   put:
 *     summary: Atualiza crop
 *     tags: [Crops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Crop'
 *     responses:
 *       200:
 *         description: Crop atualizado
 *       404:
 *         description: Crop não encontrado
 */
router.put('/:id', CropController.update);

/**
 * @swagger
 * /crops/{id}:
 *   delete:
 *     summary: Deleta crop
 *     tags: [Crops]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Crop deletado
 *       404:
 *         description: Crop não encontrado
 */
router.delete('/:id', CropController.delete);

module.exports = router;