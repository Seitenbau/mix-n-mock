'use strict';

const assert = require('assert');
const routing = require('../lib/routing');

describe('REST mock routes', () => {
    it('joins relative paths and paths with a leading slash to the REST root', () => {
        const routes = [];
        const app = {
            get: route => routes.push(route),
            use: () => {}
        };
        const paths = {mockFilesDirAbs: __dirname, staticFilesDirAbs: __dirname, sourceFolder: __dirname};
        const services = ['users', '/items/42', '/'].map(path => ({path, active: true}));
        const config = key => ({active: key === 'services/GET.mock', services});
        routing.setup(app, {serverRoot: '/', RESTRoot: '/api'}, paths, {}, {}, config);
        assert.deepStrictEqual(routes, ['/api/users', '/api/items/42', '/api/']);
        assert.strictEqual(services[1].path, '/items/42');
    });
});
