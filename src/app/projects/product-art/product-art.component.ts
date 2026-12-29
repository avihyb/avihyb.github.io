import { Component, Input } from '@angular/core';
import { ProductArt } from '../project.model';

interface Slot { x: number; y: number; free: boolean; }
interface Clip { scene: string; time: string; delay: string; from: string; slot: string; }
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

  /** Filming It All: three days of six clips, two events to a day. Each clip knows where it flies in
      from and which place it is sorted into. */
  readonly days = [84, 194, 304];
  readonly clips: Clip[] = [];
  /** The shots chosen from each day, and the reel they end up in. */
  readonly picks: { scene: string; slot: string; reel: string }[] = [];
  readonly reels: { at: string; scenes: string[] }[] = [];

  /** Climate Support: the code on the label. A pattern, not a scannable code. */
  readonly cells: Cell[] = [];
  /** What the lab measures, by the names and in the order of the platform's public passport. No values:
      a number here would read as a real farm's result. */
  readonly nutrients = ['Calcium', 'Magnesium', 'Potassium', 'Iron', 'Zinc', 'Vitamin C'];

  /** Quadnty: each motor on the frame, the way its propeller rests, and its bar. The battery is
      centred, so all four carry the same. */
  readonly motors = [
    { at: 'translate(-96 -88)', turn: 35, bar: 'translate(456 98)', load: 54 },
    { at: 'translate(96 -88)', turn: -50, bar: 'translate(524 98)', load: 54 },
    { at: 'translate(-96 88)', turn: -30, bar: 'translate(456 210)', load: 54 },
    { at: 'translate(96 88)', turn: 60, bar: 'translate(524 210)', load: 54 }
  ];

  constructor() {
    const scenes = ['sunset', 'sea', 'city', 'food', 'peak', 'street'].map(name => '#f-' + name);
    const times = ['1:12:40', '0:48:05', '2:03:17', '0:36:52', '1:27:09', '0:54:31'];
    for (let i = 0; i < 18; i++) {
      const angle = i * 2.4; // the golden angle, so neighbours never come from the same side
      const column = i % 6;
      this.clips.push({
        scene: scenes[(i + Math.floor(i / 6) * 2) % 6],
        time: times[(i * 5) % 6],
        delay: `${i * 0.11}s`,
        from: `translate(${Math.round(320 + Math.cos(angle) * 420)}px, ${Math.round(150 + Math.sin(angle) * 300)}px) rotate(${(i % 5 - 2) * 9}deg) scale(1.5)`,
        slot: `translate(${148 + column * 80 + (column > 2 ? 24 : 0)}px, ${this.days[Math.floor(i / 6)]}px)`
      });
    }
    [[0, 2, 4], [7, 9, 10], [12, 15, 17]].forEach((chosen, reel) => {
      const x = 170 + reel * 150;
      chosen.forEach(i => this.picks.push({ scene: this.clips[i].scene, slot: this.clips[i].slot, reel: `translate(${x}px, 200px)` }));
      this.reels.push({ at: `translate(${x} 200)`, scenes: chosen.map(i => this.clips[i].scene) });
    });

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
