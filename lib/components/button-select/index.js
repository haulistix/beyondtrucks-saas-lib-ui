'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var buttonSelect$1 = require('./src/button-select2.js');
var buttonSelect = require('./src/button-select.js');
var install = require('../../utils/vue/install.js');

const ElButtonSelect = install.withInstall(buttonSelect$1["default"]);

exports.buttonSelectEmits = buttonSelect.buttonSelectEmits;
exports.buttonSelectProps = buttonSelect.buttonSelectProps;
exports.ElButtonSelect = ElButtonSelect;
exports["default"] = ElButtonSelect;
//# sourceMappingURL=index.js.map
