// Configuração da API
const API_URL = 'http://localhost:3000/crops';

// Elementos do DOM
const form = document.getElementById('crop-form');
const modalTitle = document.getElementById('modal-title');
const cropsList = document.getElementById('crops-list');
const cropsTable = document.getElementById('crops-table');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const modal = document.getElementById('crop-modal');
const cropsCount = document.getElementById('crops-count');

// Controle de edição e dados
let editingId = null;
let allCrops = []; // Store all crops for filtering

// Inicializar quando página carregar
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada! Buscando crops...');
    loadCrops();
    setupModalEvents();
});

// FUNÇÃO: Configurar eventos do modal
function setupModalEvents() {
    // Fechar modal ao clicar fora dele
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });
    
    // Permitir busca com Enter na caixa de pesquisa
    const searchInput = document.getElementById('search-name');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                filterCrops();
            }
        });
    }
}

// FUNÇÃO: Abrir modal
function openModal(cropId = null) {
    if (cropId) {
        editCrop(cropId);
    } else {
        // Novo crop
        form.reset();
        editingId = null;
        modalTitle.textContent = 'Adicionar Novo Crop';
    }
    
    modal.style.display = 'flex';
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scroll
}

// FUNÇÃO: Fechar modal
function closeModal() {
    modal.style.display = 'none';
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Restore scroll
    form.reset();
    editingId = null;
    modalTitle.textContent = 'Adicionar Novo Crop';
}

// FUNÇÃO: Carregar todos os crops
async function loadCrops() {
    try {
        loading.style.display = 'block';
        cropsTable.style.display = 'none';
        errorDiv.classList.remove('show');

        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Erro ao carregar');
        }

        const crops = await response.json();
        console.log('Crops carregados:', crops);
        
        allCrops = crops; // Store for filtering
        loading.style.display = 'none';
        cropsTable.style.display = 'table';
        
        displayCrops(crops);
        updateCropsCount(crops.length);
    } catch (error) {
        console.error('Erro ao carregar:', error);
        loading.style.display = 'none';
        showError('Não foi possível carregar os crops. Verifique se a API está rodando!');
    }
}

// FUNÇÃO: Atualizar contador de crops
function updateCropsCount(count) {
    cropsCount.textContent = `📊 Total: ${count} crop${count !== 1 ? 's' : ''} encontrado${count !== 1 ? 's' : ''}`;
    cropsCount.style.display = count > 0 ? 'inline-block' : 'none';
}

// FUNÇÃO: Filtrar crops
function filterCrops() {
    const searchName = document.getElementById('search-name').value.toLowerCase().trim();
    const filterSeason = document.getElementById('filter-season').value;
    const sortBy = document.getElementById('sort-by').value;
    
    let filteredCrops = allCrops.filter(crop => {
        const matchesName = crop.name.toLowerCase().includes(searchName);
        const matchesSeason = !filterSeason || crop.season === filterSeason;
        return matchesName && matchesSeason;
    });
    
    // Sort crops
    filteredCrops.sort((a, b) => {
        switch (sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'season':
                return getSeasonOrder(a.season) - getSeasonOrder(b.season);
            case 'growth_time':
                return a.growth_time - b.growth_time;
            case 'buy_price':
                return a.buy_price - b.buy_price;
            case 'sell_price':
                return a.sell_price - b.sell_price;
            default:
                return 0;
        }
    });
    
    displayCrops(filteredCrops);
    updateCropsCount(filteredCrops.length);
}

// FUNÇÃO: Limpar filtros
function clearFilters() {
    document.getElementById('search-name').value = '';
    document.getElementById('filter-season').value = '';
    document.getElementById('sort-by').value = 'name';
    filterCrops();
}

// FUNÇÃO: Obter ordem da estação para classificação
function getSeasonOrder(season) {
    switch(season.toLowerCase()) {
        case 'spring': return 1;
        case 'summer': return 2;
        case 'fall': return 3;
        case 'winter': return 4;
        case 'all': return 5;
        default: return 6;
    }
}

// FUNÇÃO: Obter estilo da estação baseado na cor
function getSeasonStyle(season) {
    const baseStyle = "padding: 4px 8px; border-radius: 4px; font-size: 0.9em; font-weight: 500; text-shadow: 0 1px 1px rgba(0,0,0,0.1);";
    
    switch(season.toLowerCase()) {
        case 'spring':
            // Rosa/Pink para primavera
            return baseStyle + " background: #FFB6C1; color: #8B1538; border: 1px solid #FF69B4;";
        
        case 'summer':
            // Amarelo quente para verão com contraste melhorado
            return baseStyle + " background: #FF8C00; color: #FFFFFF; border: 1px solid #FF6347; text-shadow: 0 1px 2px rgba(0,0,0,0.3);";
        
        case 'fall':
            // Laranja para outono
            return baseStyle + " background: #FF8C00; color: #FFFFFF; border: 1px solid #FF6347;";
        
        case 'winter':
            // Azul para inverno
            return baseStyle + " background: #87CEEB; color: #191970; border: 1px solid #4169E1;";
        
        case 'all':
            // Verde neutro para todas as estações
            return baseStyle + " background: #90EE90; color: #006400; border: 1px solid #32CD32;";
        
        default:
            // Cor padrão caso não encontre a estação
            return baseStyle + " background: #a3b18a; color: #344e41; border: 1px solid #588157;";
    }
}

// FUNÇÃO: Mostrar crops na tabela
function displayCrops(crops) {
    cropsList.innerHTML = '';
    
    if (crops.length === 0) {
        const message = allCrops.length === 0 
            ? 'Nenhum crop cadastrado ainda. Adicione o primeiro! 🌱'
            : 'Nenhum crop encontrado com os filtros aplicados. 🔍';
            
        cropsList.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 30px; color: #999;">
                    ${message}
                </td>
            </tr>
        `;
        return;
    }
    
    crops.forEach(crop => {
        const seasonStyle = getSeasonStyle(crop.season);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>#${crop.id}</strong></td>
            <td>${crop.name}</td>
            <td><span style="${seasonStyle}">${crop.season}</span></td>
            <td>${crop.growth_time} dias</td>
            <td>${crop.buy_price}g</td>
            <td>${crop.sell_price}g</td>
            <td>${crop.regrowth_time ? crop.regrowth_time + ' dias' : '-'}</td>
            <td class="actions">
                <button class="btn btn-edit" onclick="openModal(${crop.id})">Edit</button>
                <button class="btn btn-delete" onclick="deleteCrop(${crop.id})">Delete</button>
            </td>
        `;
        cropsList.appendChild(row);
    });
}

// FUNÇÃO: Enviar formulário (criar ou atualizar)
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Coletar dados do formulário
    const cropData = {
        name: document.getElementById('name').value,
        season: document.getElementById('season').value,
        growth_time: parseInt(document.getElementById('growth_time').value),
        buy_price: parseInt(document.getElementById('buy_price').value),
        sell_price: parseInt(document.getElementById('sell_price').value),
        regrowth_time: document.getElementById('regrowth_time').value ? 
            parseInt(document.getElementById('regrowth_time').value) : null
    };
    
    console.log('Enviando crop:', cropData);
    
    try {
        let response;
        let successMessage;
        
        if (editingId) {
            // ATUALIZAR crop existente
            response = await fetch(`${API_URL}/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cropData)
            });
            successMessage = 'Crop atualizado com sucesso!';
        } else {
            // CRIAR novo crop
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cropData)
            });
            successMessage = 'Crop criado com sucesso!';
        }
        
        if (!response.ok) {
            throw new Error('Erro ao salvar');
        }
        
        // Sucesso!
        alert('✅ ' + successMessage);
        closeModal();
        loadCrops();
        
    } catch (error) {
        console.error('Erro ao salvar:', error);
        showError('Erro ao salvar crop. Verifique os dados e tente novamente.');
    }
});

// FUNÇÃO: Editar crop
async function editCrop(id) {
    console.log('Editando crop ID:', id);
    
    try {
        const response = await fetch(`${API_URL}/${id}`);
        
        if (!response.ok) {
            throw new Error('Crop não encontrado');
        }
        
        const crop = await response.json();
        console.log('Crop para editar:', crop);
        
        // Preencher formulário
        document.getElementById('name').value = crop.name;
        document.getElementById('season').value = crop.season;
        document.getElementById('growth_time').value = crop.growth_time;
        document.getElementById('buy_price').value = crop.buy_price;
        document.getElementById('sell_price').value = crop.sell_price;
        document.getElementById('regrowth_time').value = crop.regrowth_time || '';
        
        editingId = id;
        modalTitle.textContent = 'Editar Crop';
        
    } catch (error) {
        console.error('Erro ao editar:', error);
        showError('Não foi possível carregar o crop para edição.');
    }
}

// FUNÇÃO: Deletar crop
async function deleteCrop(id) {
    const confirmDelete = confirm(
        '⚠️ Tem certeza que deseja deletar este crop?\n\n' +
        'Esta ação não pode ser desfeita!'
    );
    
    if (!confirmDelete) {
        return;
    }
    
    console.log('Deletando crop ID:', id);
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Erro ao deletar');
        }
        
        alert('✅ Crop deletado com sucesso!');
        loadCrops();
        
    } catch (error) {
        console.error('Erro ao deletar:', error);
        showError('Não foi possível deletar o crop. Tente novamente.');
    }
}

// FUNÇÃO: Mostrar mensagem de erro
function showError(message) {
    errorDiv.textContent = '❌ ' + message;
    errorDiv.classList.add('show');
    
    // Auto-esconder após 5 segundos
    setTimeout(function() {
        errorDiv.classList.remove('show');
    }, 5000);
}

// Log de inicialização
console.log('✅ app.js carregado com sucesso!');