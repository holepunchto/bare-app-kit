#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

#define V(name, method) \
  static js_value_t * \
  bare_app_kit_cell_##name(js_env_t *env, js_callback_info_t *info) { \
    int err; \
\
    size_t argc = 5; \
    js_value_t *argv[5]; \
\
    bare_foundation_registry_t *registry; \
    err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry); \
    assert(err == 0); \
\
    assert(argc == 5); \
\
    void *handle; \
    if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL; \
\
    double x; \
    if (!bare_app_kit__read_double(env, argv[1], "x", &x)) return NULL; \
\
    double y; \
    if (!bare_app_kit__read_double(env, argv[2], "y", &y)) return NULL; \
\
    double width; \
    if (!bare_app_kit__read_double(env, argv[3], "width", &width)) return NULL; \
\
    double height; \
    if (!bare_app_kit__read_double(env, argv[4], "height", &height)) return NULL; \
\
    js_value_t *result; \
\
    @autoreleasepool { \
      NSCell *cell = (__bridge NSCell *) handle; \
\
      result = bare_app_kit__from_rect(env, [cell method:NSMakeRect(x, y, width, height)]); \
    } \
\
    return result; \
  }

V(drawing_rect_for_bounds, drawingRectForBounds)
V(image_rect_for_bounds, imageRectForBounds)
V(title_rect_for_bounds, titleRectForBounds)
#undef V

static js_value_t *
bare_app_kit_cell_truncates_last_visible_line(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSCell *cell = (__bridge NSCell *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, cell.truncatesLastVisibleLine, &result);
      assert(err == 0);
    } else {
      bool truncates;
      if (!bare_app_kit__read_bool(env, argv[1], "truncates_last_visible_line", &truncates)) return NULL;

      cell.truncatesLastVisibleLine = truncates;
    }
  }

  return result;
}
