#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_tracking_area_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 6;
  js_value_t *argv[6];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 6);

  double x;
  if (!bare_app_kit__read_double(env, argv[0], "x", &x)) return NULL;

  double y;
  if (!bare_app_kit__read_double(env, argv[1], "y", &y)) return NULL;

  double width;
  if (!bare_app_kit__read_double(env, argv[2], "width", &width)) return NULL;

  double height;
  if (!bare_app_kit__read_double(env, argv[3], "height", &height)) return NULL;

  int32_t options;
  if (!bare_app_kit__read_int32(env, argv[4], "options", &options)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    id owner;
    if (!bare_app_kit__read_nullable_object(env, registry, argv[5], "owner", [NSView class], &owner)) return NULL;

    NSTrackingArea *handle = [[[NSTrackingArea alloc]
      initWithRect:NSMakeRect(x, y, width, height)
           options:options
             owner:owner
          userInfo:nil] autorelease];

    result = bare_foundation_bridge(env, registry, handle);
  }

  return result;
}

static js_value_t *
bare_app_kit_tracking_area_owner(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTrackingArea *area = (__bridge NSTrackingArea *) handle;

    result = bare_foundation_bridge(env, registry, area.owner);
  }

  return result;
}

static js_value_t *
bare_app_kit_tracking_area_rect(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTrackingArea *tracking_area = (__bridge NSTrackingArea *) handle;

    result = bare_app_kit__from_rect(env, tracking_area.rect);
  }

  return result;
}

static js_value_t *
bare_app_kit_tracking_area_options(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSTrackingArea *tracking_area = (__bridge NSTrackingArea *) handle;

    err = js_create_int32(env, tracking_area.options, &result);
    assert(err == 0);
  }

  return result;
}
