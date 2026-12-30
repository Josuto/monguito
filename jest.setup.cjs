// @ts-nocheck
/**
 * Jest setup file (CommonJS on purpose: it must not go through ts-jest).
 *
 * Since v7.6, the MongoDB Node.js driver (a dependency of Mongoose >= 9.10)
 * resolves its `os` runtime adapter with a dynamic `import('os')`. Jest's
 * CommonJS sandbox rejects dynamic imports unless Node runs with
 * `--experimental-vm-modules`, and the driver swallows that rejection. The
 * client then sends a handshake without its `driver` sub-document, which the
 * MongoDB server refuses ("Missing required sub-document 'driver' in the client
 * metadata document"), so no test can connect to the in-memory database.
 *
 * Enabling `--experimental-vm-modules` is not an option here: it makes Jest
 * load `mongoose-unique-validator` (ESM-only) as native ESM, which breaks the
 * ts-jest CommonJS transform that this project relies on.
 *
 * Instead, resolve the adapters synchronously from `require('node:os')`, which is
 * what the driver does anyway outside a sandbox.
 *
 * Remove this file once the driver no longer needs a dynamic import (or Jest
 * supports it without flags) and the test suite passes without it.
 */
const os = require('node:os');
const runtimeAdapters = require('mongodb/lib/runtime_adapters');

runtimeAdapters.resolveRuntimeAdapters = async (options) => ({
  os: options?.runtimeAdapters?.os ?? os,
});
