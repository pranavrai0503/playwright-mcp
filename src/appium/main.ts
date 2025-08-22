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

import { start } from '../mcp/server.js';
import { AppiumBackend } from './server.js';
import { program } from 'commander';

program
  .version('0.0.1')
  .option('--port <port>', 'Port to listen on')
  .parse(process.argv);

const options = program.opts();
const port = options.port ? parseInt(options.port, 10) : undefined;

start({
  name: 'Appium',
  nameInConfig: 'appium',
  version: '0.0.1',
  create: () => new AppiumBackend(),
}, { port });
