<p align="center">
  <img src="rota-avatar-460.png" alt="Símbolo Rota" width="120">
</p>

# Símbolo Rota

O símbolo do site é um **r** desenhado como rota. A haste sobe da base, dobra em ângulo
reto e termina num quadrado azul: o trecho da entrega. É a frase do site em forma de letra,
"da API à interface".

Ele substitui a engrenagem genérica que ficava ao lado do `devrafaelsoares` no cabeçalho.

## Arquivos

| Arquivo | Uso |
|---|---|
| `rota.svg` | Símbolo sobre fundo escuro, sem fundo próprio |
| `rota-mono.svg` | Versão em uma cor, para carimbo ou fundo azul |
| `rota-avatar.svg`, `rota-avatar-460.png` | Avatar do GitHub e de redes, fundo `--bg-secondary` |
| `rota-avatar-accent.svg`, `rota-avatar-accent-460.png` | Avatar alternativo, fundo `--accent` |
| `../../public/favicon.ico`, `favicon.svg`, `apple-touch-icon.png` | Ícones do site |
| `../../src/components/icons/Logo.tsx` | Componente usado no cabeçalho |

Para regerar tudo depois de mudar uma medida ou cor:

```bash
python3 scripts/brand/build_mark.py
```

O script precisa de `rsvg-convert` e do ImageMagick (`magick`).

## Construção

- Grade de 64 unidades, traço de 10.
- Um único raio, de 4, igual ao `--radius-md` do site. Todos os outros cantos são retos.
- A haste ocupa de x 16,5 a 26,5; o braço vai até x 35,5; um corte de 2 separa o quadrado
  da entrega (x 37,5 a 47,5).
- A caixa do símbolo (x 16,5 a 47,5, y 9 a 55) fica centrada na grade, para o recorte
  redondo do avatar.

## Cores

Só cores do `:root` do site (`src/assets/styles/_variables.scss`):

| Papel | Variável | Valor |
|---|---|---|
| Haste | `--text-primary` | `#f1f5f9` |
| Entrega | `--accent-hover` | `#5b9dff` |
| Fundo do avatar | `--bg-secondary` | `#13171c` |
| Fundo do favicon | `--bg-tertiary` | `#1a1f26` |
| Fundo alternativo | `--accent` | `#075fe4`, com a entrega em `--bg-primary` |

## Movimento

No cabeçalho, ao passar o mouse sobre a marca, o quadrado anda 2px para a direita em
`--dur-med` com `--ease-out`. Só em dispositivos com mouse; com `prefers-reduced-motion`,
não anda.

## Usos errados

- Arredondar mais cantos, curvar a haste ou somar sombra, brilho ou gradiente.
- Usar cor fora do `:root` do site.
- Separar o quadrado da haste mais do que o corte de 2, ou trocar de lugar.
- Girar o símbolo como se fosse uma engrenagem.
- Pôr o símbolo dentro de um círculo ou caixa decorativa. O avatar redondo é o recorte da
  plataforma, não parte do desenho.
