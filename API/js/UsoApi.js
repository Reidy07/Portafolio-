document.addEventListener("DOMContentLoaded", () => {
  fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(data => {
          const productosDiv = document.getElementById("productos");
          const ofertasDiv = document.getElementById("ofertas");
          const carruselDiv = document.getElementById("carrusel");

          data.forEach((producto, index) => {

              // Agregar productos al catálogo
              productosDiv.innerHTML += `
                  <div class="col-md-4 mb-4">
                      <div class="card">
                          <img src="${producto.image}" class="card-img-top" alt="${producto.title}">
                          <div class="card-body">
                              <h5 class="card-title">${producto.title}</h5>
                              <p class="card-text">$${producto.price}</p>
                              <button class="btn btn-primary" onclick='verDetalles(${JSON.stringify(producto)})'>Ver más</button>
                          </div>
                      </div>
                  </div>
              `;
              
              // Agregar productos a la zona de ofertas
              if ([0, 3, 6].includes(index)) {
                  ofertasDiv.innerHTML += `
                      <div class="col-md-4 mb-4">
                          <div class="card">
                              <img src="${producto.image}" class="card-img-top" alt="${producto.title}">
                              <div class="card-body">
                                  <h5 class="card-title">${producto.title}</h5>
                                  <p class="card-text">$${producto.price}</p>
                                  <button class="btn btn-danger" onclick='verDetalles(${JSON.stringify(producto)})'>Ver oferta</button>
                              </div>
                          </div>
                      </div>
                  `;
              }
          });

          // Agregar productos aleatorios al carrusel
          let randomProducts = data.sort(() => 0.5 - Math.random()).slice(0, 3);
          randomProducts.forEach((producto, index) => {
              carruselDiv.innerHTML += `
                  <div class="carousel-item ${index === 0 ? 'active' : ''}">
                      <img src="${producto.image}" class="d-block w-100" alt="${producto.title}">
                      <div class="carousel-caption d-none d-md-block">
                          <h5>${producto.title}</h5>
                      </div>
                  </div>
              `;
          });
      });
});

function verDetalles(producto) {
  document.getElementById("modalTitulo").innerText = producto.title;
  document.getElementById("modalImagen").src = producto.image;
  document.getElementById("modalDescripcion").innerText = producto.description;
  document.getElementById("modalPrecio").innerText = producto.price;
  let modal = new bootstrap.Modal(document.getElementById("productoModal"));
  modal.show();
}
