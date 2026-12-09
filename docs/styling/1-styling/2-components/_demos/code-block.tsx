/**
 * docs/styling/1-colouring/2-components/_demos/code-block.tsx
 * Shows the shared code block with a header, line numbers, and copy action.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// COMPONENTS
import * as React from "react";

// DATA
import * as UI from "../../../../../src/components/ui/index.js";

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Renders the shared CodeBlock component example.
 *
 * @param showCopyButtons - Shows or hides the copy actions.
 * @param showHeaders - Shows or hides block headers.
 * @param showFooters - Shows or hides block footers.
 * @param showLineNumbers - Shows or hides line numbers.
 *
 * @return The rendered code block examples.
 */
export default function Demo({
  showCopyButtons = true,
  showHeaders = true,
  showFooters = true,
  showLineNumbers = true,
}: {
  showCopyButtons?: boolean;
  showHeaders?: boolean;
  showFooters?: boolean;
  showLineNumbers?: boolean;
}): React.JSX.Element {
  const code = "const greeting = 'Hello, Terra';\nconsole.log(greeting);";
  return (
    <div className="grid gap-4">
      <UI.CodeBlock>
        {showHeaders && (
          <UI.CodeBlockHeader>
            <UI.CodeBlockTitle>greeting.ts</UI.CodeBlockTitle>
            {showCopyButtons && (
              <UI.CodeBlockActions>
                <UI.CodeBlockCopyButton value={code} />
              </UI.CodeBlockActions>
            )}
          </UI.CodeBlockHeader>
        )}
        <UI.CodeBlockContent lineNumbers={showLineNumbers}>
          {code}
        </UI.CodeBlockContent>
        {showFooters && (
          <UI.CodeBlockFooter>TypeScript · 2 lines</UI.CodeBlockFooter>
        )}
      </UI.CodeBlock>
      <UI.CodeBlock size="sm" variant="destructive">
        {showHeaders && (
          <UI.CodeBlockHeader>
            <UI.CodeBlockTitle>Failed command</UI.CodeBlockTitle>
            {showCopyButtons && (
              <UI.CodeBlockActions>
                <UI.CodeBlockCopyButton value="pnpm run build\nBuild failed" />
              </UI.CodeBlockActions>
            )}
          </UI.CodeBlockHeader>
        )}
        <UI.CodeBlockContent wrap>
          <UI.CodeBlockLine>pnpm run build</UI.CodeBlockLine>
          {"\n"}
          <UI.CodeBlockLine variant="removed">Build failed</UI.CodeBlockLine>
        </UI.CodeBlockContent>
        {showFooters && <UI.CodeBlockFooter>Exit code 1</UI.CodeBlockFooter>}
      </UI.CodeBlock>
    </div>
  );
}

export const exampleCode =
  'import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from \'@terra-symposium/styling/ui\';\n\nconst code = "const greeting = \'Hello, Terra\';\\nconsole.log(greeting);";\n\n<CodeBlock size="sm" variant="destructive">\n  <CodeBlockHeader>\n    <CodeBlockTitle>Failed command</CodeBlockTitle>\n    <CodeBlockActions><CodeBlockCopyButton value={code} /></CodeBlockActions>\n  </CodeBlockHeader>\n  <CodeBlockContent wrap>{code}</CodeBlockContent>\n</CodeBlock>';
