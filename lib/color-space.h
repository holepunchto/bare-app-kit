#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

enum {
  bare_app_kit_color_space_srgb,
  bare_app_kit_color_space_extended_srgb,
  bare_app_kit_color_space_display_p3,
  bare_app_kit_color_space_generic_rgb,
  bare_app_kit_color_space_device_rgb,
  bare_app_kit_color_space_generic_gray,
  bare_app_kit_color_space_device_gray,
};

static js_value_t *
bare_app_kit_color_space_named(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  int32_t name;
  if (!bare_app_kit__read_int32(env, argv[0], "name", &name)) return NULL;

  NSColorSpace *space = nil;

  switch (name) {
  case bare_app_kit_color_space_srgb:
    space = [NSColorSpace sRGBColorSpace];
    break;
  case bare_app_kit_color_space_extended_srgb:
    space = [NSColorSpace extendedSRGBColorSpace];
    break;
  case bare_app_kit_color_space_display_p3:
    space = [NSColorSpace displayP3ColorSpace];
    break;
  case bare_app_kit_color_space_generic_rgb:
    space = [NSColorSpace genericRGBColorSpace];
    break;
  case bare_app_kit_color_space_device_rgb:
    space = [NSColorSpace deviceRGBColorSpace];
    break;
  case bare_app_kit_color_space_generic_gray:
    space = [NSColorSpace genericGrayColorSpace];
    break;
  case bare_app_kit_color_space_device_gray:
    space = [NSColorSpace deviceGrayColorSpace];
    break;
  }

  return bare_foundation_bridge(env, registry, space);
}

static js_value_t *
bare_app_kit_color_space_localized_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSColorSpace *space = (__bridge NSColorSpace *) handle;

  return bare_app_kit__from_string(env, space.localizedName);
}

static js_value_t *
bare_app_kit_color_space_number_of_color_components(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSColorSpace *space = (__bridge NSColorSpace *) handle;

  js_value_t *result;
  err = js_create_int32(env, (int32_t) space.numberOfColorComponents, &result);
  assert(err == 0);

  return result;
}
