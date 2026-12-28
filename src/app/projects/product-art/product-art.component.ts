import { Component, Input } from '@angular/core';
import { ProductArt } from '../project.model';

interface Slot { x: number; y: number; free: boolean; }
interface Cell { x: number; y: number; delay: string; }

/** A drawn, looping illustration of what a product does. Each one is set in that product's own
    colours. They show the idea, not the interface: none of them stands in for a real screen. */
@Component({
  selector: 'app-product-art',
  standalone: true,
  templateUrl: './product-art.component.html',
  styleUrl: './product-art.component.scss'
})
export class ProductArtComponent {
  @Input({ required: true }) art!: ProductArt;
  /** Leave empty when the art sits beside text that already says it. */
  @Input() label = '';

  /** Bambi: a week of slots; 'o' is free. The one that gets booked is drawn over its free slot. */
  readonly slots: Slot[] = [];
  /** Bambi: the pros nearby who are not the one chosen. */
  readonly others = ['translate(140 150) scale(.7)', 'translate(262 330) scale(.7)', 'translate(560 300) scale(.7)', 'translate(96 330) scale(.7)', 'translate(300 100) scale(.7)'];
  /** The barber pole's stripes; extra ones outside its window so the loop has no seam. */
  readonly stripes = [-4, -3, -2, -1, 0, 1].map(i => i * 14 - 14);

  /** Climate Support: the code on the label. A pattern, not a scannable code. */
  readonly cells: Cell[] = [];

  constructor() {
    ['o..o', '.o..', '..oo', 'o...', '.o.o'].forEach((row, r) => [...row].forEach((mark, c) =>
      this.slots.push({ x: 222 + c * 92, y: 53 + r * 60, free: mark === 'o' })));

    [
      '....#.#....', '....##.....', '.....#.....', '....#.#....',
      '#.##.##.#.#', '.#..#..##.#', '##.#.##..#.',
      '.....#.#.##', '....##..#.#', '....#.##.#.', '.....#.##.#'
    ].forEach((row, r) => [...row].forEach((mark, c) => {
      if (mark === '#') {
        this.cells.push({ x: c * 12, y: r * 12, delay: `${((r * 7 + c * 3) % 11) * 0.05}s` });
      }
    }));
  }
}
