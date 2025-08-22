/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type { ServerBackend, CallToolResult, ClientVersion, Root } from '../mcp/server.js';
import type { Tool } from '@modelcontextprotocol/sdk/types.js';
import { remote, type Browser } from 'webdriverio';
import { toMcpTool } from '../mcp/tool.js';
import elementTools from './tools/element.js';
import mouseTools from './tools/mouse.js';
import keyboardTools from './tools/keyboard.js';
import screenshotTools from './tools/screenshot.js';
import { AppiumResponse } from './appiumResponse.js';
import { AppiumTool } from './appiumTool.js';

class AppiumBackend implements ServerBackend {
  private _driver?: Browser;
  private _tools = new Map<string, AppiumTool<any>>();

  constructor() {
    for (const tool of [...elementTools, ...mouseTools, ...keyboardTools, ...screenshotTools])
      this._tools.set(tool.schema.name, tool);
  }


  async initialize(clientVersion: any, roots: any[]): Promise<void> {
    if (!process.env.MCP_APPIUM_APP_PATH)
      throw new Error('The MCP_APPIUM_APP_PATH environment variable must be set to the path of your app.');
    try {
      // TODO: Get capabilities from config
      this._driver = await remote({
        logLevel: 'trace',
        outputDir: process.cwd(),
        // These capabilities are for a local Android emulator.
        // They will need to be configurable.
        capabilities: {
          platformName: 'Android',
          'appium:automationName': 'UiAutomator2',
          'appium:deviceName': 'Android Emulator',
          'appium:app': process.env.MCP_APPIUM_APP_PATH
        }
      });
    } catch (e) {
      console.error('Failed to initialize Appium driver:');
      console.error(e);
      throw e;
    }
  }

  async listTools(): Promise<Tool[]> {
    return Array.from(this._tools.values()).map(t => toMcpTool(t.schema));
  }

  async callTool(name: string, args: any): Promise<CallToolResult> {
    const tool = this._tools.get(name);
    if (!tool)
      throw new Error(`Unknown tool: ${name}`);

    if (!this._driver)
        throw new Error('Appium driver not initialized');

    const response = new AppiumResponse();
    await tool.run(this._driver!, args, response);
    return response.serialize();
  }

  async serverClosed(): Promise<void> {
    await this._driver?.deleteSession();
  }
}

export { AppiumBackend };
