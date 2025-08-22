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

import { z } from 'zod';
import { defineAppiumTool } from '../appiumTool.js';

const findElement = defineAppiumTool({
  schema: {
    name: 'appium_findElement',
    title: 'Find Element',
    description: 'Finds an element on the screen.',
    inputSchema: z.object({
      selector: z.string().describe('The selector to use to find the element.'),
    }),
    type: 'readOnly',
  },
  run: async (driver, params, response) => {
    const element = await driver.$(params.selector);
    if (!element.elementId) {
      response.addError(`Could not find element with selector "${params.selector}"`);
      return;
    }
    response.addResult(`Found element with selector "${params.selector}" and id ${element.elementId}`);
  },
});

const getText = defineAppiumTool({
  schema: {
    name: 'appium_getText',
    title: 'Get Element Text',
    description: 'Gets the text of an element.',
    inputSchema: z.object({
      elementId: z.string().describe('The ID of the element to get the text of.'),
    }),
    type: 'readOnly',
  },
  run: async (driver, params, response) => {
    const element = await driver.$(params.elementId);
    if (!element.elementId) {
      response.addError(`Could not find element with id "${params.elementId}"`);
      return;
    }
    const text = await element.getText();
    response.addResult(text);
  },
});

export default [
  findElement,
  getText,
];
