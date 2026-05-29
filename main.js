const loadingScreenHandler = {
    _elements: {
        heavy: document.getElementById("heavy-loading"),
        light: document.getElementById("light-loading")
    },
    _heavyLoadings: [],
    _lightLoadings: [],
    _currentID: 0,
    _heavyActive: false,
    _lightActive: false,
    _loadingScreenClass: class {
        constructor(screenID, type, duration) {
            this.screenID = screenID;
            
            let heavyList = loadingScreenHandler._heavyLoadings;
            let lightList = loadingScreenHandler._lightLoadings;
            if (type == "Heavy") {
                heavyList.push(screenID);
                loadingScreenHandler._heavyActive = true;
            } else {
                lightList.push(screenID);
                loadingScreenHandler._lightActive = true;
            }
            loadingScreenHandler.CheckActives();
            if (duration) {
                setTimeout(this.Finish, duration * 1000);
            }
        }
        Finish() {
            let heavyList = loadingScreenHandler._heavyLoadings;
            let lightList = loadingScreenHandler._lightLoadings;
            heavyList.splice(heavyList.indexOf(this.screenID));
            lightList.splice(lightList.indexOf(this.screenID));
            if (heavyList.length == 0) {
                loadingScreenHandler._heavyActive = false;
            }
            if (lightList.length == 0) {
                loadingScreenHandler._lightActive = false;
            }
            loadingScreenHandler.CheckActives();
        }
    },
    Activate: function(type, duration) {
        this._currentID += 1;
        let screen = new this._loadingScreenClass(this._currentID, type, duration);
        return screen;
    },
    CheckActives: function() {
        let heavy = loadingScreenHandler._elements.heavy;
        let light = loadingScreenHandler._elements.light;
        if (this._heavyActive) {
            heavy.classList.add("active");
        } else {
            heavy.classList.remove("active");
        }
        if (this._lightActive) {
            light.classList.add("active");
        } else {
            light.classList.remove("active");
        }
        return [this._heavyActive, this._lightActive];
    }
}

loadingScreenHandler.Activate("Heavy",1.5);

// MODULOS LOGISTICA
// Provisão, Fornecedores, Itens, Veículos, Categorias Veículos, Montagem de Faturamento, Consulta de Vendas
// MODULOS VENDAS
// Lançar Venda, Alterar Venda, Consulta de Vendas
// MODULOS FINANCEIRO
// Consulta de Faturas, Fornecedores, Histórico de Transações
// MODULOS FORNECEDORES
// Serviços, Agenda, Acompanhar Pagamento