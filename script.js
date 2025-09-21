const contenedor = document.getElementById('catalogo');

// Llamada al backend
fetch("http://localhost:3000/catalogo")
  .then(res => res.json())
  .then(data => {
    data.forEach(servicio => {
      const card = document.createElement('div');
      card.classList.add('card');

      card.innerHTML = `
        <img src="/images/${servicio.imagen}" alt="${servicio.nombre}">
        <div class="card-content">
          <h3>${servicio.nombre}</h3>
          <p>${servicio.descripcion}</p>
          <p class="precio">$${servicio.precio} desde</p>
        </div>
        <a href="#" class="btn">Ver Más →</a>
      `;

      contenedor.appendChild(card);
    });
  })
  .catch(err => console.error("Error al cargar catálogo:", err));
