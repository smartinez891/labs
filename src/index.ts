/** labs */

export function greet(name: string): string {
  return `hello, ${name}`;
}

if (require.main === module) {
  console.log(greet(process.argv[2] ?? 'world'));
}
