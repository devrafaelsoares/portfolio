import type { SVGAttributes } from 'react';

/**
 * Símbolo Rota: um r desenhado como rota, em grade de 64.
 * A haste sobe da base e dobra em ângulo reto; o quadrado é a entrega.
 * Fonte e regras: docs/brand/README.md.
 */
export default function Logo({ ...props }: SVGAttributes<SVGElement>) {
    return (
        <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' {...props}>
            <path className='logo-rota__stem' d='M16.5 55V13a4 4 0 0 1 4-4H35.5V19H26.5V55Z' />
            <rect className='logo-rota__arm' x='37.5' y='9' width='10' height='10' />
        </svg>
    );
}
