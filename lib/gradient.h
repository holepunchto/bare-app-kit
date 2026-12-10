#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_gradient_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 3);

  js_value_t *result;

  @autoreleasepool {
    NSArray *colors;
    if (!bare_app_kit__read_objects(env, registry, argv[0], "colors", [NSColor class], &colors)) return NULL;

    NSGradient *handle;

    if (argc == 1) {
      handle = [[[NSGradient alloc] initWithColors:colors] autorelease];
    } else {
      CGFloat *locations = NULL;

      js_value_type_t type;
      err = js_typeof(env, argv[1], &type);
      assert(err == 0);

      if (type != js_null) {
        uint32_t len;
        if (!bare_app_kit__read_array(env, argv[1], "locations", &len)) return NULL;

        locations = malloc(len * sizeof(CGFloat));

        for (uint32_t i = 0; i < len; i++) {
          js_value_t *element;
          double location;
          if (!bare_app_kit__element(env, argv[1], i, &element) || !bare_app_kit__read_double(env, element, "location", &location)) {
            free(locations);

            return NULL;
          }

          locations[i] = location;
        }
      }

      void *color_space_handle;
      if (bare_foundation_read_type(env, registry, argv[2], "colorSpace", [NSColorSpace class], &color_space_handle) < 0) {
        free(locations);

        return NULL;
      }

      NSColorSpace *color_space = (__bridge NSColorSpace *) color_space_handle;

      handle = [[[NSGradient alloc] initWithColors:colors atLocations:locations colorSpace:color_space] autorelease];

      free(locations);
    }

    result = bare_foundation_bridge(env, registry, handle);
  }

  return result;
}

static js_value_t *
bare_app_kit_gradient_number_of_color_stops(js_env_t *env, js_callback_info_t *info) {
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
    NSGradient *gradient = (__bridge NSGradient *) handle;

    err = js_create_int32(env, gradient.numberOfColorStops, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_gradient_draw_in_rect(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 6;
  js_value_t *argv[6];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 6);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double x;
  if (!bare_app_kit__read_double(env, argv[1], "x", &x)) return NULL;

  double y;
  if (!bare_app_kit__read_double(env, argv[2], "y", &y)) return NULL;

  double width;
  if (!bare_app_kit__read_double(env, argv[3], "width", &width)) return NULL;

  double height;
  if (!bare_app_kit__read_double(env, argv[4], "height", &height)) return NULL;

  double angle;
  if (!bare_app_kit__read_double(env, argv[5], "angle", &angle)) return NULL;

  @autoreleasepool {
    NSGradient *gradient = (__bridge NSGradient *) handle;

    [gradient drawInRect:NSMakeRect(x, y, width, height) angle:angle];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_gradient_draw_in_path(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *path_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "path", [NSBezierPath class], &path_handle) < 0) return NULL;

  NSBezierPath *path = (__bridge NSBezierPath *) path_handle;

  double angle;
  if (!bare_app_kit__read_double(env, argv[2], "angle", &angle)) return NULL;

  @autoreleasepool {
    NSGradient *gradient = (__bridge NSGradient *) handle;

    [gradient drawInBezierPath:path angle:angle];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_gradient_interpolated_color_at(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double location;
  if (!bare_app_kit__read_double(env, argv[1], "location", &location)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSGradient *gradient = (__bridge NSGradient *) handle;

    result = bare_foundation_bridge(env, registry, [gradient interpolatedColorAtLocation:location]);
  }

  return result;
}
