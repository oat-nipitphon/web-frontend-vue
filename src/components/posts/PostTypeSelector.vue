
<script setup>
const props = defineProps({
  typeMode: {
    type: String,
    default: 'existing',
  },
  typeId: {
    type: [String, Number],
    default: '',
  },
  newType: {
    type: String,
    default: '',
  },
  postTypes: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits([
  'update:typeMode',
  'update:typeId',
  'update:newType',
])

const changeMode = (mode) => {
  emit('update:typeMode', mode)

  if (mode === 'existing') {
    emit('update:newType', '')
  } else {
    emit('update:typeId', '')
  }
}
</script>

<template>
  <div class="post-type-selector">

    <label class="form-label fw-semibold">
      Post Type <span class="text-danger">*</span>
    </label>

    <div class="d-flex gap-3 mb-3">

      <div class="form-check">
        <input
          id="existingType"
          class="form-check-input"
          type="radio"
          :checked="typeMode === 'existing'"
          @change="changeMode('existing')"
        />

        <label for="existingType" class="form-check-label">
          Existing Type
        </label>
      </div>

      <div class="form-check">
        <input
          id="newType"
          class="form-check-input"
          type="radio"
          :checked="typeMode === 'new'"
          @change="changeMode('new')"
        />

        <label for="newType" class="form-check-label">
          New Type
        </label>
      </div>

    </div>

    <select
      v-if="typeMode === 'existing'"
      :value="typeId"
      class="form-select"
      required
      @change="emit('update:typeId', $event.target.value)"
    >
      <option value="" disabled>
        Select Post Type
      </option>

      <option
        v-for="type in postTypes"
        :key="type.id"
        :value="String(type.id)"
      >
        {{ type.name }}
      </option>
    </select>

    <input
      v-else
      :value="newType"
      type="text"
      class="form-control"
      placeholder="Enter new post type"
      required
      @input="emit('update:newType', $event.target.value)"
    />

  </div>
</template>
