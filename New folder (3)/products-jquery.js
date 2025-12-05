$(function(){
  // Global helper to open a product page programmatically
  window.openProduct = function(id){
    window.location.href = 'product.html?id=' + id;
  };

  // Fetch products using jQuery's getJSON (minimal jQuery network usage)
  $.getJSON('https://fakestoreapi.com/products')
    .done(function(products){
      const $grid = $('#productGrid');
      products.forEach(function(p){
        const $card = $(`
          <div class="card" data-id="${p.id}">
            <img src="${p.image}">
            <h4>${p.title.substring(0,40)}...</h4>
            <strong>$${p.price}</strong>
          </div>
        `);
        $grid.append($card);
      });
    })
    .fail(function(){
      console.error('Failed to load products');
    });

  // Delegated click handler to open product page using the global helper
  $('#productGrid').on('click', '.card', function(){
    const id = $(this).data('id');
    openProduct(id);
  });
});
