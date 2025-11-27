import React, { useState } from "react";
import { Link } from "react-router-dom";

const productos = [
    {
        id: 1,
        nombre: "Producto 1",
        desc: "Lorem ipsum dolor sit amet.",
        img: "https://tr.rbxcdn.com/180DAY-d4a6d1564bf7c0e65447501bdb3cc584/420/420/FaceAccessory/Png/noFilter"
    },
    {
        id: 2,
        nombre: "Producto 2",
        desc: "Lorem ipsum dolor sit amet.",
        img: "https://i.pinimg.com/564x/35/5b/34/355b34aa609eb8b5ce9f44a6cac905c9.jpg"
    },
    {
        id: 3,
        nombre: "Producto 3",
        desc: "Lorem ipsum dolor sit amet.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2LvNBgxYzT2La3NGJPKOLCNbMTy1EKs-JpQ&s"
    },
    {
        id: 4,
        nombre: "Producto 4",
        desc: "Lorem ipsum dolor sit amet.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDEkpr32b614QWDW2la47B2I0xsCJfVvEfNw&s"
    },
    {
        id: 5,
        nombre: "Producto 5",
        desc: "Lorem ipsum dolor sit amet.",
        img: "https://i.pinimg.com/736x/9e/62/67/9e62675c91355272bbc9a9cc407081e2.jpg"
    },
    {
        id: 6,
        nombre: "Producto 6",
        desc: "Lorem ipsum dolor sit amet.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbWYCZOCCteNYvQUV2COyt6lHYERORI9oLa2TlnQzmH1XJ16AXkYY1jPiR-Z2qMw_G3yQ&usqp=CAU"
    }
];

const Bienvenida: React.FC = () => {

    const [productoSeleccionado, setProductoSeleccionado] = useState<any>(null);

    return (
        <div>
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
                <div className="container">
                    <a className="navbar-brand" href="#">Mi Plataforma</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link text-white" to="/">Inicio</Link>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text-white" href="#">Productos</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link text-white" href="#">Contacto</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="bg-light text-center py-5">
                <div className="container">
                    <h1 className="display-4 mb-3">¡Bienvenido a la plataforma!</h1>
                    <p className="lead mb-4">Explora nuestras imágenes y productos destacados.</p>
                    <Link to="/" className="btn btn-primary btn-lg">Volver al Formulario</Link>
                </div>
            </section>

            {/* Carrusel */}
            <section className="container my-5">
                <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3"></button>
                    </div>

                    <div className="carousel-inner rounded shadow">
                        <div className="carousel-item active">
                            <img src="https://cdn.sanity.io/images/5vm5yn1d/pro/41c7e7ce298604b0801fc2b1b76371a47e9ebb83-950x633.jpg?fm=webp&q=80" className="d-block w-100" />
                        </div>
                        <div className="carousel-item">
                            <img src="https://imagenes.elpais.com/resizer/v2/NZJCPWHXINAOZNBVOWNVKJO5ZU.jpg?auth=c762895721540964c8025922fdeae9c74bfae633361228ec5aa2158e4de7865e&width=1200" className="d-block w-100" />
                        </div>
                        <div className="carousel-item">
                            <img src="https://images.unsplash.com/photo-1730638131058-107c85d3a56c?fm=jpg&q=60&w=3000" className="d-block w-100" />
                        </div>
                        <div className="carousel-item">
                            <img src="https://plus.unsplash.com/premium_photo-1667099521839-00fe64d99468?fm=jpg&q=60&w=3000" className="d-block w-100" />
                        </div>
                    </div>

                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>
                </div>
            </section>

            {/* Cards de productos */}
            <section className="container py-5">
                <h2 className="text-center mb-4">Productos Destacados</h2>

                <div className="row g-4">
                    {productos.map((p) => (
                        <div className="col-md-4" key={p.id}>
                            <div className="card shadow h-100">
                                <img
                                    src={p.img}
                                    className="card-img-top"
                                    style={{ height: "260px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title">{p.nombre}</h5>
                                    <p className="card-text">{p.desc}</p>
                                    <button
                                        className="btn btn-primary w-100"
                                        data-bs-toggle="modal"
                                        data-bs-target="#modalProducto"
                                        onClick={() => setProductoSeleccionado(p)}
                                    >
                                        Comprar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Modal dinámico */}
            <div className="modal fade" id="modalProducto" tabIndex={-1}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        {productoSeleccionado && (
                            <>
                                <div className="modal-header">
                                    <h5 className="modal-title">{productoSeleccionado.nombre}</h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="modal"
                                    ></button>
                                </div>
                                <div className="modal-body text-center">
                                    <img
                                        src={productoSeleccionado.img}
                                        className="img-fluid rounded mb-3"
                                        style={{ maxHeight: "300px", objectFit: "cover" }}
                                    />
                                    <p>{productoSeleccionado.desc}</p>
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" data-bs-dismiss="modal">
                                        Cerrar
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-primary text-white text-center py-4 mt-5">
                <p className="mb-0">© 2025 Mi Plataforma. Todos los derechos reservados.</p>
            </footer>
        </div>
    );
};

export default Bienvenida;


