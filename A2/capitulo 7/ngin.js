function Ngin(context, imagem){
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.vida = 0
}

Ngin.prototype = {
    atualizar: function(){
        var ctx = this.context;

        if(this.x < 0 || this.x > ctx.canvas.width - this.imagem.width) {
            this.velocidade *= -1;    
        };

        this.x += this.velocidade;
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

    rets.push({
        x: this.x,
        y: this.y,
        largura: this.imagem.width,
        altura: this.imagem.height
    });

    return rets;
    },
    colidiuCom: function(outro) {
        if (outro instanceof Tiro) {
            this.vida--;
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);
            if (this.vida <= 0) {
                this.animacao.excluirSprite(this);
                this.colisor.excluirSprite(this);
                alert('SEXTOU');
                
            }
        }
    }
}
