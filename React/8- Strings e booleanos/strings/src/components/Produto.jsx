import { useState } from "react";


function Produto({ nome, preco, descricao, imagem, larguraImagem, alturaImagem }) {


    const [favorito, setFavorito] = useState(false);
    const [mostrarDescricao, setMostrarDescricao] = useState(false);



    return (

        <div>

            <h2>{nome}</h2>
            <p>{preco}</p>

            <button onClick={() => setFavorito(!favorito)}>

                {favorito
                    ? "💖Favoritado"
                    : "🖤Favoritar"
                }
            </button>

            <button onClick={() =>
                setMostrarDescricao(!mostrarDescricao)}>

                {mostrarDescricao
                    ? "Ocultar descrição"
                    : "👀 Ver descricao"}
            </button>

            {mostrarDescricao && (
                <div>
                    <p>{descricao}</p>
                    
                    {imagem && (
                        <img
                            src={imagem}
                            alt={nome}
                            style={{
                                width: larguraImagem,
                                heigth: alturaImagem,
                                objectFit: "contain"
                            }}
                        />
                    )}
                </div>
                
                 
            )}

        </div>

    )
}


export default Produto;