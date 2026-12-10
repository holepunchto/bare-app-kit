#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_layout_dimension_equal_to_constant(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSLayoutDimension class], &handle) < 0) return NULL;

  double constant;
  if (!bare_app_kit__read_double(env, argv[1], "constant", &constant)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSLayoutDimension *dimension = (__bridge NSLayoutDimension *) handle;

    result = bare_foundation_bridge(env, registry, [dimension constraintEqualToConstant:constant]);
  }

  return result;
}

static js_value_t *
bare_app_kit_layout_dimension_greater_than_or_equal_to_constant(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSLayoutDimension class], &handle) < 0) return NULL;

  double constant;
  if (!bare_app_kit__read_double(env, argv[1], "constant", &constant)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSLayoutDimension *dimension = (__bridge NSLayoutDimension *) handle;

    result = bare_foundation_bridge(env, registry, [dimension constraintGreaterThanOrEqualToConstant:constant]);
  }

  return result;
}

static js_value_t *
bare_app_kit_layout_dimension_less_than_or_equal_to_constant(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSLayoutDimension class], &handle) < 0) return NULL;

  double constant;
  if (!bare_app_kit__read_double(env, argv[1], "constant", &constant)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSLayoutDimension *dimension = (__bridge NSLayoutDimension *) handle;

    result = bare_foundation_bridge(env, registry, [dimension constraintLessThanOrEqualToConstant:constant]);
  }

  return result;
}

static js_value_t *
bare_app_kit_layout_dimension_equal_to_anchor_multiplier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 4;
  js_value_t *argv[4];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 4);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSLayoutDimension class], &handle) < 0) return NULL;

  void *anchor;
  if (bare_foundation_read_type(env, registry, argv[1], "anchor", [NSLayoutDimension class], &anchor) < 0) return NULL;

  double multiplier;
  if (!bare_app_kit__read_double(env, argv[2], "multiplier", &multiplier)) return NULL;

  double constant;
  if (!bare_app_kit__read_double(env, argv[3], "constant", &constant)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSLayoutDimension *dimension = (__bridge NSLayoutDimension *) handle;

    result = bare_foundation_bridge(env, registry, [dimension constraintEqualToAnchor:(__bridge NSLayoutDimension *) anchor multiplier:multiplier constant:constant]);
  }

  return result;
}

static js_value_t *
bare_app_kit_layout_dimension_greater_than_or_equal_to_anchor_multiplier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 4;
  js_value_t *argv[4];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 4);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSLayoutDimension class], &handle) < 0) return NULL;

  void *anchor;
  if (bare_foundation_read_type(env, registry, argv[1], "anchor", [NSLayoutDimension class], &anchor) < 0) return NULL;

  double multiplier;
  if (!bare_app_kit__read_double(env, argv[2], "multiplier", &multiplier)) return NULL;

  double constant;
  if (!bare_app_kit__read_double(env, argv[3], "constant", &constant)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSLayoutDimension *dimension = (__bridge NSLayoutDimension *) handle;

    result = bare_foundation_bridge(env, registry, [dimension constraintGreaterThanOrEqualToAnchor:(__bridge NSLayoutDimension *) anchor multiplier:multiplier constant:constant]);
  }

  return result;
}

static js_value_t *
bare_app_kit_layout_dimension_less_than_or_equal_to_anchor_multiplier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 4;
  js_value_t *argv[4];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 4);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSLayoutDimension class], &handle) < 0) return NULL;

  void *anchor;
  if (bare_foundation_read_type(env, registry, argv[1], "anchor", [NSLayoutDimension class], &anchor) < 0) return NULL;

  double multiplier;
  if (!bare_app_kit__read_double(env, argv[2], "multiplier", &multiplier)) return NULL;

  double constant;
  if (!bare_app_kit__read_double(env, argv[3], "constant", &constant)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSLayoutDimension *dimension = (__bridge NSLayoutDimension *) handle;

    result = bare_foundation_bridge(env, registry, [dimension constraintLessThanOrEqualToAnchor:(__bridge NSLayoutDimension *) anchor multiplier:multiplier constant:constant]);
  }

  return result;
}
