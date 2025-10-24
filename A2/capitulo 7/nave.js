function Nave(context, teclado, imagem){
    this.context = context;
    this.teclado = teclado;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
}

Nave.prototype = {
    atualizar: function(){
        if (this.teclado.pressionada(SETA_ESQUERDA) && this.x > 0)
            this.x -= this.velocidade;
        if (this.teclado.pressionada(SETA_DIREITA) && 
        this.x < this.context.canvas.width - this.imagem.width)
            this.x += this.velocidade;

        if (this.teclado.pressionada(SETA_CIMA) && this.y > 0)
            this.y -= this.velocidade;
        if (this.teclado.pressionada(SETA_BAIXO) && 
        this.y < this.context.canvas.height - this.imagem.height)
            this.y += this.velocidade;
    },
    desenhar: function(){
        this.context.drawImage(this.imagem, this.x, this.y,
            this.imagem.width, this.imagem.height);
        var ctx = this.context;
        ctx.save();
        ctx.strokeStyle = 'yellow'; 
        var rets = this.retangulosColisao();
        for (var i in rets) {
        var r = rets[i];
    ctx.strokeRect(r.x, r.y, r.largura, r.altura);
    }
        ctx.restore();
    },

    retangulosColisao: function() {
    var rets = [];

    // retangulo de colisão
    rets.push({
        x: this.x,
        y: this.y,
        largura: this.imagem.width,
        altura: this.imagem.height
    });
    return rets;
    },
    colidiuCom: function(outro) {
        // Se colidiu com um onvi (ou com n.gin tbmkk)
        if ((outro instanceof Ovni) || (outro instanceof Ngin)){
            this.animacao.desligar();
            alert('WOAH');
        }
    },
    atirar: function(){
        var t = new Tiro(this.context, this);
        this.animacao.novoSprite(t);
        this.colisor.novoSprite(t);
    }
}