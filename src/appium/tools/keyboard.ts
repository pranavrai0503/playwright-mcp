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

const type = defineAppiumTool({
  schema: {
    name: 'appium_type',
    title: 'Type Text',
    description: 'Types text into an element.',
    inputSchema: z.object({
      elementId: z.string().describe('The ID of the element to type into.'),
      text: z.string().describe('The text to type.'),
    }),
    type: 'destructive',
  },
  run: async (driver, params, response) => {
    const element = await driver.$(params.elementId);
    if (!element.elementId) {
      response.addError(`Could not find element with id "${params.elementId}"`);
      return;
    }
    await element.setValue(params.text);
    response.addResult(`Typed "${params.text}" into element with id "${params.elementId}"`);
  },
});

export default [
  type,
];
