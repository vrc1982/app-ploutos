<template>
	<el-form-item v-for="item in props.items.filter(Boolean)" :key="item.prop" :label="item.label" :prop="item.prop" :style="item.style || {}">
		<!-- INPUT TEXT --->
		<el-input
			:validate-event="false"
			v-model="props.state.form[item.prop]"
			:placeholder="item.placeholder"
			:type="item.subType || 'text'"
			:disabled="item.disabled || false"
			:formatter="format[item.format]?.formatter"
			:parser="format[item.format]?.parser"
			:autocomplete="item.subType === 'password' ? 'new-password' : 'off'"
			v-if="item.type === 'input' && item.subType !== 'file'"
		>
			<template v-if="item.prepend" #prepend>{{ item.prepend }}</template>
			<template v-if="item.append" #append>{{ item.append }}</template>
		</el-input>

		<!-- INPUT FILE --->
		<div v-if="item.type === 'input' && item.subType === 'file'" style="height: var(--el-component-size-large); display: flex; align-items: center">
			<input
				:ref="(el) => setFileInputRef(item.prop, el)"
				type="file"
				:accept="item.accept"
				:multiple="item.multiple"
				:key="fileInputCounter + '-' + item.prop"
				@change="(e) => handleFileChange(e, item)"
				style="display: none"
			/>
			<el-button type="success" @click="fileInputRefs[item.prop] && fileInputRefs[item.prop].click()"> Seleccionar archivo{{ item.multiple ? 's' : '' }} </el-button>
		</div>

		<!-- PREVIEW INPUT FILE --->
		<Preview v-if="item.type === 'input' && item.subType === 'file' && props.state.form[item.prop]" :item="item" :state="props.state" />

		<!-- SELECT --->
		<el-select
			:validate-event="false"
			v-model="props.state.form[item.prop]"
			:placeholder="item.placeholder"
			v-if="item.type === 'select'"
			:multiple="item.multiple"
			@change="item.change"
			filterable
		>
			<el-option v-for="(option, index) in item.options" :key="index" :label="option" :value="!isNaN(Number(index)) ? Number(index) : index" />
		</el-select>

		<!-- INPUT NUMBER --->
		<el-input-number :validate-event="false" v-model="props.state.form[item.prop]" :min="item.min" v-if="item.type === 'inputNumber'" />

		<!-- INPUT TAG --->
		<el-input-tag :validate-event="false" v-model="props.state.form[item.prop]" :placeholder="item.placeholder" draggable clearable v-if="item.type === 'inputTag'" />

		<!-- DATE PICKER --->
		<el-date-picker
			:validate-event="false"
			v-model="props.state.form[item.prop]"
			:placeholder="item.placeholder"
			type="date"
			format="DD-MM-YYYY"
			value-format="YYYY-MM-DD"
			v-if="item.type === 'datePicker'"
		/>

		<!-- DATETIME PICKER --->
		<el-date-picker
			:validate-event="false"
			v-model="props.state.form[item.prop]"
			:placeholder="item.placeholder"
			type="datetime"
			format="DD-MM-YYYY HH:mm"
			value-format="YYYY-MM-DD HH:mm"
			v-if="item.type === 'dateTimePicker'"
		/>

		<!-- SWITCH --->
		<el-switch
			:validate-event="false"
			v-model="props.state.form[item.prop]"
			inline-prompt
			:active-value="1"
			:inactive-value="0"
			:active-text="item.activeText || 'Si'"
			:inactive-text="item.inactiveText || 'No'"
			v-if="item.type === 'switch'"
		/>

		<!-- RADIO GROUP --->
		<el-radio-group :validate-event="false" v-model="props.state.form[item.prop]" @change="item.change" v-if="item.type === 'radioGroup'">
			<el-radio-button v-for="(option, index) in item.options" :value="Number(index)">
				{{ option }}
			</el-radio-button>
		</el-radio-group>

		<!-- ITEM TYPE COMPONENT --->
		<component v-if="item.type === 'component' && item.prop" :is="item.component" :item="item" :state="props.state" v-bind="item.props" v-model="props.state.form[item.prop]" :ref="item.ref" />
		<component v-else-if="item.type === 'component'" :is="item.component" :item="item" :state="props.state" v-bind="item.props" :ref="item.ref" />

		<!-- ITEM WITH COMPONENT --->
		<component v-if="item.type !== 'component' && item.component && props.state.form[item.prop]" :is="item.component" :item="item" :state="props.state" />

		<!-- DIVIDER --->
		<el-divider v-if="item.type === 'divider'">
			{{ item.text }}
		</el-divider>
	</el-form-item>
</template>

<script setup>
	import format from '@/utils/format';
	import { ref, reactive } from 'vue';

	// COMPONENTS
	import Preview from '@/components/Preview.vue';

	// PROPS
	const props = defineProps(['items', 'state']);

	// Contador para recrear inputs file automáticamente
	const fileInputCounter = ref(0);

	// Refs para los input file ocultos (por item.prop)
	const fileInputRefs = reactive({});
	const setFileInputRef = (prop, el) => {
		if (el) fileInputRefs[prop] = el;
	};

	const handleFileChange = (e, item) => {
		// Si es selección múltiple, guardar todos los archivos como array
		if (item.multiple) {
			const files = Array.from(e.target.files);
			item.change ? item.change(e, item) : (props.state.form[item.prop] = files);
		} else {
			item.change ? item.change(e, item) : (props.state.form[item.prop] = e.target.files[0]);
		}
		// Incrementar contador para forzar recreación del input
		fileInputCounter.value++;
	};
</script>
