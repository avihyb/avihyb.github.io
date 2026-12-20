import { Component, Input } from '@angular/core';
import { ProductArt } from '../project.model';

interface Slot { x: number; y: number; booked: boolean; }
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

  /** Bambi: a week of slots. '#' is taken; a digit is one that gets booked, in that order. */
  readonly slots: Slot[] = [];
  readonly bookings: (Slot & { n: string })[] = [];
  /** The barber pole's stripes; one extra above and below so the loop has no seam. */
  readonly stripes = [-1, 0, 1, 2, 3, 4, 5, 6].map(i => i * 60);

  /** Climate Support: the code on the label. A pattern, not a scannable code. */
  readonly cells: Cell[] = [];

  constructor() {
    ['#..#', '.1#.', '#..2', '.#..', '#3.#'].forEach((row, r) => [...row].forEach((mark, c) => {
      const slot = { x: 222 + c * 92, y: 53 + r * 60, booked: mark === '#' };
      /\d/.test(mark) ? this.bookings.push({ ...slot, n: mark }) : this.slots.push(slot);
    }));
    this.bookings.sort((a, b) => a.n.localeCompare(b.n));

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
