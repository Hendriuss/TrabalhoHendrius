document.addEventListener('DOMContentLoaded', () => {

    const surpriseButton = document.getElementById('surprise-button');
    // Esta linha automaticamente encontra todas as 5 receitas
    const recipeItems = document.querySelectorAll('.recipe-item');
    
    if (!surpriseButton || recipeItems.length === 0) {
        console.error("Elementos necessários (Botão Surpresa ou Receitas) não encontrados.");
        return; 
    }

    surpriseButton.addEventListener('click', () => {
        
        // 1. Limpa destaques e colapsa todos os detalhes
        recipeItems.forEach(item => {
            item.classList.remove('highlight');
            
            const btn = item.querySelector('.show-recipe-btn');
            const collapseId = btn.getAttribute('data-bs-target');
            
            const collapseElement = document.querySelector(collapseId);
            
            if (collapseElement && collapseElement.classList.contains('show')) {
                 const bsCollapse = new bootstrap.Collapse(collapseElement, { toggle: false }); 
                 bsCollapse.hide();
            }
        });

        // 2. Lógica do Sorteio
        const totalRecipes = recipeItems.length;
        // Gera um índice aleatório de 0 até o número total de receitas - 1
        const randomIndex = Math.floor(Math.random() * totalRecipes);
        
        const selectedRecipeItem = recipeItems[randomIndex];
        
        // 3. Ações na Receita Sorteada
        selectedRecipeItem.classList.add('highlight');
        
        // 4. Exibe e rola
        const selectedBtn = selectedRecipeItem.querySelector('.show-recipe-btn');
        const selectedCollapseId = selectedBtn.getAttribute('data-bs-target');
        const selectedCollapseElement = document.querySelector(selectedCollapseId);
        
        if (selectedCollapseElement) {
            const bsCollapse = new bootstrap.Collapse(selectedCollapseElement, { toggle: false });
            bsCollapse.show();
            
            // CRÍTICO: Usa um listener para rolar APÓS o colapso estar totalmente aberto.
            selectedCollapseElement.addEventListener('shown.bs.collapse', function handler() {
                selectedRecipeItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
                selectedCollapseElement.removeEventListener('shown.bs.collapse', handler);
            });
        } else {
             // Se o elemento de colapso não for encontrado, pelo menos rola para o card principal.
             selectedRecipeItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });
});