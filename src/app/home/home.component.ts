import { Component } from '@angular/core';

/** A tool in the stack, and where it was used. */
interface Tool {
  name: string;
  icon: string;
  usedIn: string;
}

/** A tool in its place on the honeycomb. */
interface Cell extends Tool {
  /** offset from the centre of the portrait, in cell widths */
  x: number;
  y: number;
  core: boolean;
}

/** Height of one honeycomb row, in cell widths. */
const ROW = Math.sqrt(3) / 2;

/** The portrait is exactly three cells wide, so these places tile flush against its sides.
    Both rings run clockwise from the top left. */
const INNER_RING = [[-1, -2], [1, -2], [2, 0], [1, 2], [-1, 2], [-2, 0]];
const OUTER_RING = [
  [-0.5, -3], [0.5, -3], [2, -2], [2.5, -1], [2.5, 1], [2, 2],
  [0.5, 3], [-0.5, 3], [-2, 2], [-2.5, 1], [-2.5, -1], [-2, -2]
];

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  /** The core of a full stack role, on the ring that touches the portrait. */
  private readonly core: Tool[] = [
    { name: 'TypeScript', icon: 'typescript', usedIn: 'All three products' },
    { name: 'React', icon: 'react', usedIn: 'Climate Support, Filming It All' },
    { name: 'Next.js', icon: 'nextdotjs', usedIn: 'Climate Support, Filming It All' },
    { name: 'Node.js', icon: 'nodedotjs', usedIn: 'REST API with Express' },
    { name: 'PostgreSQL', icon: 'postgresql', usedIn: 'Bambi, Climate Support' },
    { name: 'Angular', icon: 'angular', usedIn: 'This site' }
  ];

  /** Everything around it. */
  private readonly wider: Tool[] = [
    { name: 'Supabase', icon: 'supabase', usedIn: 'Bambi, Climate Support' },
    { name: 'Firebase', icon: 'firebase', usedIn: 'Bambi' },
    { name: 'Tailwind CSS', icon: 'tailwindcss', usedIn: 'Climate Support, Filming It All' },
    { name: 'Flutter', icon: 'flutter', usedIn: 'Bambi' },
    { name: 'Git', icon: 'git', usedIn: 'Every project' },
    { name: 'GitHub Actions', icon: 'githubactions', usedIn: 'Bambi, Climate Support' },
    { name: 'Vitest', icon: 'vitest', usedIn: 'Climate Support' },
    { name: 'Claude Code', icon: 'claude', usedIn: 'Daily workflow' },
    { name: 'AWS', icon: 'aws', usedIn: 'Cloud infrastructure' },
    { name: 'Python', icon: 'python', usedIn: 'Networks project' },
    { name: 'Java', icon: 'openjdk', usedIn: 'Viking Chess' },
    { name: 'C++', icon: 'cplusplus', usedIn: 'Operating systems project' }
  ];

  readonly cells: Cell[] = [
    ...place(this.core, INNER_RING, true),
    ...place(this.wider, OUTER_RING, false)
  ];
}

function place(tools: Tool[], ring: number[][], core: boolean): Cell[] {
  return tools.map((tool, i) => ({ ...tool, x: ring[i][0], y: ring[i][1] * ROW, core }));
}
