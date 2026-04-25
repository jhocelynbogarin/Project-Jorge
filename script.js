// Seleccionamos todos los cuadros que tienen un precio asignado
const checkboxes = document.querySelectorAll('.item-pedido');
const totalDisplay = document.getElementById('total-final');

checkboxes.forEach(box => {
    box.addEventListener('change', () => {
        let total = 0;
        
        // Recorremos solo los que están seleccionados
        document.querySelectorAll('.item-pedido:checked').forEach(seleccionado => {
            total += parseFloat(seleccionado.getAttribute('data-precio'));
        });
        
        // Actualizamos el número en la pantalla
        totalDisplay.innerText = total;
    });
});