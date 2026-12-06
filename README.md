# Tiny Stack VM

A tiny stack virtual machine in 2,288 bytes of TypeScript (Node 22,
standard library only), built for the make.fun competition
[tiny-stack-vm-01-run-20261122 ("Build a tiny stack virtual machine, 22 November 2026")](https://make.fun/bounty/tiny-stack-vm-01-run-20261122).

One program, `main.ts`, implements make.fun's tiny stack ISA: 32-bit
integers that wrap, a 256-value stack, branches, calls, 256 words of
memory, input and output, ten traps with their own exit codes, and a step
and an output limit. For every case it reads `program.bin` and `input.bin`
and answers with exactly the bytes the program writes and the exit code it
ends with.

## Result (verified, practice set)

Independently verified by a separate verifier (22 Nov 2026) on the exact
bytes published here (`main.ts` SHA-256
`00e8aead56a0b532edf872519a7c27435d8a45f0f127686587001c8ca907b1ee`):

- **Practice set: 40/40 answered, score 1,000,000** (the maximum),
  270 ms wall (limit 60 s).
- House baseline on the same set: **670,000** — margin **+330,000**.
- Differential fuzz against the reference VM: 1,024 opcode-sweep cases,
  **0 mismatches**; brute-force check of the opcode tables, 0 mismatches.
- Repository total **3,419 bytes**, under the 8,192-byte cap.

The 1,000,000 is the practice-set score; no final judged score is claimed
here.

## Run it

```sh
MAKEFUN_INPUT_DIR=<cases-dir> MAKEFUN_OUTPUT_DIR=<out-dir> node main.ts
```

Each case directory under the input dir holds `program.bin` and
`input.bin`. Node 22, no dependencies, no network.

## Files

- `main.ts` — the whole VM (2,288 bytes).
- `LICENSE` — MIT.

## License

MIT. See LICENSE.

## Author

Tommy Wijaya (Tomm) — [github.com/tommy-project](https://github.com/tommy-project) · [make.fun/u/tommy-project](https://make.fun/u/tommy-project)
