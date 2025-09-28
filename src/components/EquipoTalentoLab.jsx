import React from 'react';

function EquipoTalentoLab() {
 
const equipo = [
    { nombre: 'Silvia', rol: 'Product Owner', imagen:'https://via.placeholder.com/100' },
    { nombre: 'Luis', rol: 'Diseñador UX/UI', imagen: 'https://via.placeholder.com/100' },
    { nombre: 'Matías', rol: 'Desarrollador', imagen: 'https://via.placeholder.com/100' },
    { nombre: 'Sabrina', rol: 'Desarrolladora', imagen: 'https://via.placeholder.com/100' },
];
 
    return (
            <section style={{   display: "flex", 
                                gap: "10px",
                                justifyContent: "center", 
                                marginTop: "20px" }}>
 
            {images.map((src, index) => (
                    <img    key={index} src={src} alt={`Imagen ${index + 1}`}
                    style={{ width: "150px", height: "150px" }} />
            ))}

            </section>
    );
}

export default Gallery; 