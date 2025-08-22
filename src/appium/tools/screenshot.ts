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

const takeScreenshot = defineAppiumTool({
  schema: {
    name: 'appium_takeScreenshot',
    title: 'Take Screenshot',
    description: 'Takes a screenshot of the current screen.',
    inputSchema: z.object({}),
    type: 'readOnly',
  },
  run: async (driver, params, response) => {
    const screenshot = await driver.takeScreenshot();
    response.addResult(`data:image/png;base64,${screenshot}`);
  },
});

export default [
  takeScreenshot,
];
