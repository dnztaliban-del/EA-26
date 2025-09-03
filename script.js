// EA 26 - Ferramenta Editável - JavaScript

class EA26Tool {
    constructor() {
        this.data = {};
        this.dynamicFields = [];
        this.fieldCounter = 0;
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadFromLocalStorage();
        this.updatePreview();
        this.setupAutoSave();
    }

    bindEvents() {
        // Toolbar buttons
        document.getElementById('saveBtn').addEventListener('click', () => this.saveData());
        document.getElementById('loadBtn').addEventListener('click', () => this.loadData());
        document.getElementById('exportBtn').addEventListener('click', () => this.toggleExportOptions());
        document.getElementById('clearBtn').addEventListener('click', () => this.clearData());
        document.getElementById('addFieldBtn').addEventListener('click', () => this.showAddFieldModal());

        // Export buttons
        document.getElementById('exportJsonBtn').addEventListener('click', () => this.exportData('json'));
        document.getElementById('exportCsvBtn').addEventListener('click', () => this.exportData('csv'));
        document.getElementById('exportTxtBtn').addEventListener('click', () => this.exportData('txt'));

        // Modal events
        document.getElementById('closeModal').addEventListener('click', () => this.hideAddFieldModal());
        document.getElementById('cancelAddField').addEventListener('click', () => this.hideAddFieldModal());
        document.getElementById('addFieldConfirm').addEventListener('click', () => this.addCustomField());

        // Field type change
        document.getElementById('fieldType').addEventListener('change', (e) => {
            const selectOptionsGroup = document.getElementById('selectOptionsGroup');
            selectOptionsGroup.style.display = e.target.value === 'select' ? 'block' : 'none';
        });

        // Form field events
        this.bindFormEvents();

        // Click outside modal to close
        document.getElementById('addFieldModal').addEventListener('click', (e) => {
            if (e.target.id === 'addFieldModal') {
                this.hideAddFieldModal();
            }
        });
    }

    bindFormEvents() {
        const formFields = [
            'projectName', 'description', 'category', 'priority', 'startDate', 
            'endDate', 'responsible', 'status', 'budget', 'tags', 'notes'
        ];

        formFields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                element.addEventListener('input', () => this.updatePreview());
                element.addEventListener('change', () => this.updatePreview());
            }
        });
    }

    updatePreview() {
        const data = this.collectFormData();
        const preview = document.getElementById('dataPreview');
        
        let previewText = '';
        
        if (Object.keys(data).length === 0) {
            previewText = 'Os dados inseridos aparecerão aqui em tempo real';
        } else {
            previewText = '=== DADOS DO PROJETO EA-26 ===\n\n';
            
            for (const [key, value] of Object.entries(data)) {
                if (value && value.toString().trim() !== '') {
                    const label = this.getFieldLabel(key);
                    previewText += `${label}: ${value}\n`;
                }
            }

            // Add dynamic fields
            this.dynamicFields.forEach(field => {
                const element = document.getElementById(field.id);
                if (element && element.value && element.value.trim() !== '') {
                    previewText += `${field.name}: ${element.value}\n`;
                }
            });
        }
        
        preview.textContent = previewText;
    }

    getFieldLabel(key) {
        const labels = {
            projectName: 'Nome do Projeto',
            description: 'Descrição',
            category: 'Categoria',
            priority: 'Prioridade',
            startDate: 'Data de Início',
            endDate: 'Data de Término',
            responsible: 'Responsável',
            status: 'Status',
            budget: 'Orçamento',
            tags: 'Tags',
            notes: 'Observações'
        };
        return labels[key] || key;
    }

    collectFormData() {
        const data = {};
        const formFields = [
            'projectName', 'description', 'category', 'priority', 'startDate', 
            'endDate', 'responsible', 'status', 'budget', 'tags', 'notes'
        ];

        formFields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element && element.value) {
                data[fieldId] = element.value;
            }
        });

        // Add dynamic fields
        this.dynamicFields.forEach(field => {
            const element = document.getElementById(field.id);
            if (element && element.value) {
                data[field.id] = element.value;
            }
        });

        return data;
    }

    saveData() {
        const data = this.collectFormData();
        data._dynamicFields = this.dynamicFields;
        data._timestamp = new Date().toISOString();
        
        localStorage.setItem('ea26_data', JSON.stringify(data));
        this.showToast('Dados salvos com sucesso!');
    }

    loadData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        this.loadDataFromObject(data);
                        this.showToast('Dados carregados com sucesso!');
                    } catch (error) {
                        this.showToast('Erro ao carregar arquivo!', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    loadFromLocalStorage() {
        const savedData = localStorage.getItem('ea26_data');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                this.loadDataFromObject(data);
            } catch (error) {
                console.error('Erro ao carregar dados do localStorage:', error);
            }
        }
    }

    loadDataFromObject(data) {
        // Load regular form fields
        Object.keys(data).forEach(key => {
            if (key.startsWith('_')) return; // Skip metadata
            const element = document.getElementById(key);
            if (element) {
                element.value = data[key];
            }
        });

        // Load dynamic fields
        if (data._dynamicFields) {
            this.dynamicFields = data._dynamicFields;
            this.recreateDynamicFields();
        }

        this.updatePreview();
    }

    recreateDynamicFields() {
        const container = document.getElementById('dynamicFields');
        // Remove existing dynamic fields
        const existingFields = container.querySelectorAll('.dynamic-field');
        existingFields.forEach(field => field.remove());

        // Recreate dynamic fields
        this.dynamicFields.forEach(field => {
            this.createDynamicFieldElement(field);
        });
    }

    clearData() {
        if (confirm('Tem certeza que deseja limpar todos os dados?')) {
            // Clear form fields
            const formFields = document.querySelectorAll('.form-control');
            formFields.forEach(field => {
                field.value = '';
            });

            // Clear dynamic fields
            this.dynamicFields = [];
            this.recreateDynamicFields();

            // Clear localStorage
            localStorage.removeItem('ea26_data');

            this.updatePreview();
            this.showToast('Dados limpos com sucesso!');
        }
    }

    showAddFieldModal() {
        document.getElementById('addFieldModal').style.display = 'flex';
        document.getElementById('fieldName').focus();
    }

    hideAddFieldModal() {
        document.getElementById('addFieldModal').style.display = 'none';
        // Clear modal fields
        document.getElementById('fieldName').value = '';
        document.getElementById('fieldType').value = 'text';
        document.getElementById('selectOptions').value = '';
        document.getElementById('fieldPlaceholder').value = '';
        document.getElementById('selectOptionsGroup').style.display = 'none';
    }

    addCustomField() {
        const name = document.getElementById('fieldName').value.trim();
        const type = document.getElementById('fieldType').value;
        const placeholder = document.getElementById('fieldPlaceholder').value.trim();
        const options = document.getElementById('selectOptions').value.trim();

        if (!name) {
            this.showToast('Nome do campo é obrigatório!', 'error');
            return;
        }

        const fieldId = `custom_field_${this.fieldCounter++}`;
        const field = {
            id: fieldId,
            name: name,
            type: type,
            placeholder: placeholder,
            options: type === 'select' ? options.split(',').map(o => o.trim()) : []
        };

        this.dynamicFields.push(field);
        this.createDynamicFieldElement(field);
        this.hideAddFieldModal();
        this.showToast('Campo adicionado com sucesso!');
    }

    createDynamicFieldElement(field) {
        const container = document.getElementById('dynamicFields');
        const fieldDiv = document.createElement('div');
        fieldDiv.className = 'dynamic-field';
        fieldDiv.setAttribute('data-field-id', field.id);

        let inputElement = '';
        switch (field.type) {
            case 'textarea':
                inputElement = `<textarea id="${field.id}" class="form-control" placeholder="${field.placeholder}" rows="3"></textarea>`;
                break;
            case 'select':
                const options = field.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');
                inputElement = `<select id="${field.id}" class="form-control"><option value="">Selecione...</option>${options}</select>`;
                break;
            case 'checkbox':
                inputElement = `<input type="checkbox" id="${field.id}" class="form-check-input"> <label for="${field.id}" class="form-check-label">${field.placeholder || 'Marcar'}</label>`;
                break;
            default:
                inputElement = `<input type="${field.type}" id="${field.id}" class="form-control" placeholder="${field.placeholder}">`;
        }

        fieldDiv.innerHTML = `
            <button class="remove-field" onclick="ea26.removeCustomField('${field.id}')">
                <i class="fas fa-times"></i>
            </button>
            <div class="form-group">
                <label for="${field.id}">${field.name}:</label>
                ${inputElement}
            </div>
        `;

        container.appendChild(fieldDiv);

        // Bind events to new field
        const element = document.getElementById(field.id);
        if (element) {
            element.addEventListener('input', () => this.updatePreview());
            element.addEventListener('change', () => this.updatePreview());
        }
    }

    removeCustomField(fieldId) {
        if (confirm('Tem certeza que deseja remover este campo?')) {
            // Remove from array
            this.dynamicFields = this.dynamicFields.filter(field => field.id !== fieldId);
            
            // Remove from DOM
            const fieldElement = document.querySelector(`[data-field-id="${fieldId}"]`);
            if (fieldElement) {
                fieldElement.remove();
            }

            this.updatePreview();
            this.showToast('Campo removido com sucesso!');
        }
    }

    toggleExportOptions() {
        const exportOptions = document.getElementById('exportOptions');
        exportOptions.style.display = exportOptions.style.display === 'none' ? 'block' : 'none';
    }

    exportData(format) {
        const data = this.collectFormData();
        data._dynamicFields = this.dynamicFields;
        data._timestamp = new Date().toISOString();
        data._version = 'EA-26 v1.0';

        let content = '';
        let filename = '';
        let mimeType = '';

        switch (format) {
            case 'json':
                content = JSON.stringify(data, null, 2);
                filename = `ea26_data_${new Date().toISOString().split('T')[0]}.json`;
                mimeType = 'application/json';
                break;
            
            case 'csv':
                content = this.convertToCSV(data);
                filename = `ea26_data_${new Date().toISOString().split('T')[0]}.csv`;
                mimeType = 'text/csv';
                break;
            
            case 'txt':
                content = this.convertToText(data);
                filename = `ea26_data_${new Date().toISOString().split('T')[0]}.txt`;
                mimeType = 'text/plain';
                break;
        }

        this.downloadFile(content, filename, mimeType);
        this.showToast(`Dados exportados em ${format.toUpperCase()}!`);
    }

    convertToCSV(data) {
        const headers = [];
        const values = [];

        Object.keys(data).forEach(key => {
            if (!key.startsWith('_')) {
                headers.push(this.getFieldLabel(key));
                values.push(data[key] || '');
            }
        });

        return headers.join(',') + '\n' + values.join(',');
    }

    convertToText(data) {
        let text = '=== DADOS DO PROJETO EA-26 ===\n\n';
        text += `Gerado em: ${new Date().toLocaleString('pt-BR')}\n\n`;

        Object.keys(data).forEach(key => {
            if (!key.startsWith('_') && data[key] && data[key].toString().trim() !== '') {
                const label = this.getFieldLabel(key);
                text += `${label}: ${data[key]}\n`;
            }
        });

        return text;
    }

    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    setupAutoSave() {
        setInterval(() => {
            const data = this.collectFormData();
            if (Object.keys(data).length > 0) {
                data._dynamicFields = this.dynamicFields;
                data._timestamp = new Date().toISOString();
                localStorage.setItem('ea26_autosave', JSON.stringify(data));
            }
        }, 30000); // Auto-save every 30 seconds
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        toastMessage.textContent = message;
        toast.style.display = 'block';
        
        if (type === 'error') {
            toast.querySelector('.toast-content').style.background = 'linear-gradient(45deg, #dc3545, #e83e8c)';
        } else {
            toast.querySelector('.toast-content').style.background = 'linear-gradient(45deg, #28a745, #20c997)';
        }

        setTimeout(() => {
            toast.style.display = 'none';
        }, 3000);
    }

    // Utility methods
    validateForm() {
        const requiredFields = ['projectName'];
        let isValid = true;

        requiredFields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element && !element.value.trim()) {
                element.classList.add('error');
                isValid = false;
            } else if (element) {
                element.classList.remove('error');
                element.classList.add('success');
            }
        });

        return isValid;
    }

    resetValidation() {
        const formControls = document.querySelectorAll('.form-control');
        formControls.forEach(control => {
            control.classList.remove('success', 'error');
        });
    }

    // API for external integration
    getData() {
        return this.collectFormData();
    }

    setData(data) {
        this.loadDataFromObject(data);
    }

    addField(field) {
        this.dynamicFields.push(field);
        this.createDynamicFieldElement(field);
    }

    getVersion() {
        return 'EA-26 v1.0';
    }
}

// Initialize the application
let ea26;
document.addEventListener('DOMContentLoaded', () => {
    ea26 = new EA26Tool();
    console.log('EA-26 Ferramenta Editável carregada com sucesso!');
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
            case 's':
                e.preventDefault();
                ea26.saveData();
                break;
            case 'o':
                e.preventDefault();
                ea26.loadData();
                break;
            case 'e':
                e.preventDefault();
                ea26.toggleExportOptions();
                break;
        }
    }
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EA26Tool;
}

