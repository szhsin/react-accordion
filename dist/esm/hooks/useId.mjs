import React, { useEffect, useState } from "react";
import { ACCORDION_PREFIX } from "../utils/constants.mjs";
// src/hooks/useId.ts
let current = 0;
const useIdShim = () => {
	const [id, setId] = useState();
	useEffect(() => setId(++current), []);
	return id && `${ACCORDION_PREFIX}-${id}`;
};
const useId = React.useId || useIdShim;
export { useId };
