import type { CallToolResult } from '../mcp/server.js';
import type { ImageContent, TextContent } from '@modelcontextprotocol/sdk/types.js';

export class AppiumResponse {
  private _result: (TextContent | ImageContent)[] = [];
  private _errors: string[] = [];

  addResult(text: string) {
    this._result.push({ type: 'text', text });
  }

  addError(error: string) {
    this._errors.push(error);
  }

  serialize(): CallToolResult {
    const content: (TextContent | ImageContent)[] = [];
    if (this._errors.length) {
      content.push({
        type: 'text',
        text: '### Errors\n' + this._errors.join('\n')
      });
    }
    content.push(...this._result);
    return {
      content,
    };
  }
}
