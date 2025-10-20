// Configuração da API
const API_URL = 'http://localhost:3000/crops';

// Elementos do DOM
const form = document.getElementById('crop-form');
const formTitle = document.getElementById('form-title');
const cropsList = document.getElementById('crops-list');
const cropsTable = document.getElementById('crops-table');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// Controle de edição
let editingId = null;

// Inicializar quando página carregar
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página carregada! Buscando crops...');
    loadCrops();
});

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
        
        loading.style.display = 'none';
        cropsTable.style.display = 'table';
        
        displayCrops(crops);
    } catch (error) {
        console.error('Erro ao carregar:', error);
        loading.style.display = 'none';
        showError('Não foi possível carregar os crops. Verifique se a API está rodando!');
    }
}

// FUNÇÃO: Mostrar crops na tabela
function displayCrops(crops) {
    cropsList.innerHTML = '';
    
    if (crops.length === 0) {
        cropsList.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 30px; color: #999;">
                    Nenhum crop cadastrado ainda. Adicione o primeiro acima! 🌱
                </td>
            </tr>
        `;
        return;
    }
    
    crops.forEach(crop => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>#${crop.id}</strong></td>
            <td>${crop.name}</td>
            <td><span style="background: #e3f2fd; padding: 4px 8px; border-radius: 4px; font-size: 0.9em;">${crop.season}</span></td>
            <td>${crop.growth_time} dias</td>
            <td>${crop.buy_price}g</td>
            <td>${crop.sell_price}g</td>
            <td>${crop.regrowth_time ? crop.regrowth_time + ' dias' : '-'}</td>
            <td class="actions">
                <button class="btn btn-edit" onclick="editCrop(${crop.id})">Editar</button>
                <button class="btn btn-delete" onclick="deleteCrop(${crop.id})">Deletar</button>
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
        form.reset();
        editingId = null;
        formTitle.textContent = 'Adicionar Novo Crop';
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
        formTitle.textContent = 'Editar Crop';
        
        // Scroll para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
    } catch (error) {
        console.error('Erro ao editar:', error);
        showError('Não foi possível carregar o crop para edição.');
    }
}

// FUNÇÃO: Cancelar edição
function cancelEdit() {
    form.reset();
    editingId = null;
    formTitle.textContent = 'Adicionar Novo Crop';
    console.log('Edição cancelada');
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