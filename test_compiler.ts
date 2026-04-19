import { executeCode } from './src/services/compiler.ts';

async function test() {
  console.log("Testing Java execution...");
  const javaCode = `
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Piston!");
    }
}
  `;
  const result = await executeCode('java', javaCode);
  console.log("Result success:", result.success);
  console.log("Output:", result.output);
  
  if (result.success && result.output.includes("Hello from Piston!")) {
    console.log("TEST PASSED");
  } else {
    console.log("TEST FAILED");
    process.exit(1);
  }
}

test();
