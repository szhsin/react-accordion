"use strict";
const require_runtime = require("../_virtual/_rolldown/runtime.cjs");
let react = require("react");
const require_constants = require("../utils/constants.cjs");
react = require_runtime.__toESM(react, 1);
// src/hooks/useId.ts
let current = 0;
const useIdShim = () => {
	const [id, setId] = (0, react.useState)();
	(0, react.useEffect)(() => setId(++current), []);
	return id && `${require_constants.ACCORDION_PREFIX}-${id}`;
};
const useId = react.default.useId || useIdShim;
exports.useId = useId;
