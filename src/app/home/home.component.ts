import { Component } from '@angular/core';
import { SpotlightDirective } from '../shared/spotlight.directive';

/** A tool in the stack. */
interface Tool {
  name: string;
  icon: string;
}

/** A tool in its place on the honeycomb. */
interface Cell extends Tool {
  /** offset from the centre of the portrait, in cell widths */
  x: number;
  y: number;
  core: boolean;
}

/** How strongly a cell feels the pointer (0 to 1), and the direction it leans in. */
interface Lean {
  near: number;
  x: number;
  y: number;
}

const REST: Lean = { near: 0, x: 0, y: 0 };

/** How far the pointer is felt, in cell widths. */
const REACH = 2.1;

/** Width of the whole comb, in cell widths; matches .comb in the stylesheet. */
const COMB_WIDTH = 6;

/** Height of one honeycomb row, in cell widths. */
const ROW = Math.sqrt(3) / 2;

/** The portrait is exactly three cells wide, so these places tile flush against its sides.
    Both rings run clockwise from the top left. */
const INNER_RING = [[-1, -2], [1, -2], [2, 0], [1, 2], [-1, 2], [-2, 0]];
const OUTER_RING = [
  [-0.5, -3], [0.5, -3], [2, -2], [2.5, -1], [2.5, 1], [2, 2],
  [0.5, 3], [-0.5, 3], [-2, 2], [-2.5, 1], [-2.5, -1], [-2, -2]
];
/** The four corners, where the top and bottom rows still have room inside the comb's width. */
const CORNERS = [[-1.5, -3], [1.5, -3], [1.5, 3], [-1.5, 3]];

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SpotlightDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  /** The core of a full stack role, on the ring that touches the portrait. */
  private readonly core: Tool[] = [
    { name: 'TypeScript', icon: 'typescript' },
    { name: 'React', icon: 'react' },
    { name: 'Next.js', icon: 'nextdotjs' },
    { name: 'Node.js', icon: 'nodedotjs' },
    { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'Angular', icon: 'angular' }
  ];

  /** Everything around it. */
  private readonly wider: Tool[] = [
    { name: 'Supabase', icon: 'supabase' },
    { name: 'Firebase', icon: 'firebase' },
    { name: 'Tailwind CSS', icon: 'tailwindcss' },
    { name: 'Flutter', icon: 'flutter' },
    { name: 'Git', icon: 'git' },
    { name: 'GitHub Actions', icon: 'githubactions' },
    { name: 'Vitest', icon: 'vitest' },
    { name: 'Claude Code', icon: 'claude' },
    { name: 'AWS', icon: 'aws' },
    { name: 'Python', icon: 'python' },
    { name: 'Java', icon: 'openjdk' },
    { name: 'C++', icon: 'cplusplus' }
  ];

  private readonly corners: Tool[] = [
    { name: 'Three.js', icon: 'threedotjs' },
    { name: 'Vite', icon: 'vite' },
    { name: 'Docker', icon: 'docker' },
    { name: 'Cloudflare', icon: 'cloudflare' }
  ];

  readonly cells: Cell[] = [
    ...place(this.core, INNER_RING, true),
    ...place(this.wider, OUTER_RING, false),
    ...place(this.corners, CORNERS, false)
  ];

  /** How the comb answers the pointer: the few cells around it brighten and lean away from it. */
  lean: Lean[] = this.cells.map(() => REST);

  followPointer(event: MouseEvent): void {
    if (!window.matchMedia('(hover: hover)').matches) {
      return;
    }
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const cell = box.width / COMB_WIDTH;
    const x = (event.clientX - box.left - box.width / 2) / cell;
    const y = (event.clientY - box.top - box.height / 2) / cell;
    this.lean = this.cells.map(c => {
      const dx = c.x - x;
      const dy = c.y - y;
      const t = Math.max(0, 1 - Math.hypot(dx, dy) / REACH);
      const near = t * t * (3 - 2 * t);
      return near ? { near, x: dx * near, y: dy * near } : REST;
    });
  }

  settle(): void {
    this.lean = this.cells.map(() => REST);
  }
}

function place(tools: Tool[], ring: number[][], core: boolean): Cell[] {
  return tools.map((tool, i) => ({ ...tool, x: ring[i][0], y: ring[i][1] * ROW, core }));
}
