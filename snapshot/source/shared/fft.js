const local_a1e12a9e = new Map();
function fn_ee32150c(arg) {
  if (!local_a1e12a9e.has(arg)) {
    const local = (2 * Math.PI) / arg;
    local_a1e12a9e.set(arg, {
      cos: Float32Array.from(
        {
          length: arg / 2,
        },
        (arg, arg_2) => Math.cos(local * arg_2),
      ),
      sin: Float32Array.from(
        {
          length: arg / 2,
        },
        (arg, arg_2) => Math.sin(local * arg_2),
      ),
    });
  }
  return local_a1e12a9e.get(arg);
}
export function fn_ac571361(arg, arg_2) {
  const local = arg.length;
  const { cos: local_2, sin: local_3 } = fn_ee32150c(local);
  for (let local = 1, local_2 = 0; local < local; local++) {
    let local = local >> 1;
    for (; local_2 & local; local >>= 1) {
      local_2 ^= local;
    }
    local_2 ^= local;
    if (local < local_2) {
      [arg[local], arg[local_2]] = [arg[local_2], arg[local]];
      [arg_2[local], arg_2[local_2]] = [arg_2[local_2], arg_2[local]];
    }
  }
  for (let local = 2; local <= local; local <<= 1) {
    const local = local >> 1;
    const local_2 = local / local;
    for (let local = 0; local < local; local += local) {
      for (let local = 0; local < local; local++) {
        const local = local_2[local * local_2];
        const local_2 = -local_3[local * local_2];
        const local_3 = local + local;
        const local_4 = local_3 + local;
        const local_5 = arg[local_4] * local - arg_2[local_4] * local_2;
        const local_6 = arg[local_4] * local_2 + arg_2[local_4] * local;
        arg[local_4] = arg[local_3] - local_5;
        arg_2[local_4] = arg_2[local_3] - local_6;
        arg[local_3] += local_5;
        arg_2[local_3] += local_6;
      }
    }
  }
}
