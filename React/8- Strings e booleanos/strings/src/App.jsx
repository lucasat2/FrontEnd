import Produto from "./components/Produto";

function App() {


  return (

    <div>

      <Produto
        nome="Mouse Gamer"
        preco={<p>R${80} reais</p>}
        descricao="Mouse gamer com 221 dpi"
        imagem="https://upload.wikimedia.org/wikipedia/commons/2/23/Raton.gif?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
        larguraImagem="70px"
        AlturaImagem="70px"
      />

      <Produto
        nome="Teclado mecânico"
        preco={<p>R${400} reais</p>}
        descricao="Excelente precisão na digitação"
        imagem="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQQvYDdYV-8efjz27RrZZm6bsNkPmTTTakHHLyw2wYLECp8QPtnQpycUN3dh8YvBZjjyn_MShvXJv3Z7NDaV4djNbFWrE2WJLiChRhQN1kj0UJ0HOeIJAQDoA"
        larguraImagem="100px"
        AlturaImagem="50px"
      />

      <Produto
        nome="GTA VI"
        preco={<p>R${550} reais</p>}
        descricao="O jogo mais vendido do ano"
        imagem="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQETZ-Dk0JiXjJ04_wN6uhAWrjDhusA07QnmPa0leHbNA&s=10"
        larguraImagem="100px"
        AlturaImagem="100px"
      />

    </div>

  )
}

export default App;
