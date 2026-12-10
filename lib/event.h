#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_event_type(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_int32(env, event.type, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_modifier_flags(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_int32(env, event.modifierFlags, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_timestamp(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_double(env, event.timestamp, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_window_number(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_int32(env, event.windowNumber, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_click_count(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_int32(env, event.clickCount, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_button_number(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_int32(env, event.buttonNumber, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_pressure(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_double(env, event.pressure, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_location_in_window(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    result = bare_app_kit__from_point(env, event.locationInWindow);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_location_in_window_into(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  uint32_t offset;
  if (!bare_app_kit__read_uint32(env, argv[2], "offset", &offset)) return NULL;

  double *out;

  if (!bare_app_kit__buffer(env, argv[1], offset, 2, &out)) {
    err = js_throw_type_error(env, NULL, "Expected an array buffer with room for 2 doubles");
    assert(err == 0);

    return NULL;
  }

  @autoreleasepool {
    NSEvent *event = (__bridge NSEvent *) handle;

    __typeof__(event.locationInWindow) value = event.locationInWindow;

    out[0] = value.x;
    out[1] = value.y;
  }

  return NULL;
}

static void
bare_app_kit_event_location_in_window_into_typed(js_value_t *receiver, int32_t bare_tag, js_value_t *bare_buffer, uint32_t bare_offset, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;

  js_env_t *env;
  err = js_get_typed_callback_info(info, &env, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  double *out;

  if (!bare_app_kit__buffer(env, bare_buffer, bare_offset, 2, &out)) return;

  @autoreleasepool {
    NSEvent *event = (NSEvent *) bare_object;

    __typeof__(event.locationInWindow) value = event.locationInWindow;

    out[0] = value.x;
    out[1] = value.y;
  }
}

static js_value_t *
bare_app_kit_event_delta_x(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_double(env, event.deltaX, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_delta_y(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_double(env, event.deltaY, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_scrolling_delta_x(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_double(env, event.scrollingDeltaX, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_scrolling_delta_y(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_double(env, event.scrollingDeltaY, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_magnification(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_double(env, event.magnification, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_tracking_area(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    NSTrackingArea *area;

    @try {
      area = event.trackingArea;
    } @catch (NSException *exception) {
      bare_app_kit__throw_exception(env, exception);

      return NULL;
    }

    result = bare_foundation_bridge(env, registry, area);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_characters(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    result = bare_app_kit__from_string(env, event.characters);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_characters_ignoring_modifiers(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    result = bare_app_kit__from_string(env, event.charactersIgnoringModifiers);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_key_code(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_create_int32(env, event.keyCode, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_repeat(js_env_t *env, js_callback_info_t *info) {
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
    NSEvent *event = (__bridge NSEvent *) handle;

    err = js_get_boolean(env, event.ARepeat, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_current(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSApp currentEvent]);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_current_modifier_flags(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    err = js_create_int32(env, (int32_t) [NSEvent modifierFlags], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_current_mouse_location(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_app_kit__from_point(env, [NSEvent mouseLocation]);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_current_pressed_mouse_buttons(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    err = js_create_int32(env, (int32_t) [NSEvent pressedMouseButtons], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_double_click_interval(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  err = js_get_callback_info(env, info, &argc, argv, NULL, NULL);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    err = js_create_double(env, [NSEvent doubleClickInterval], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_mouse_event(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 10;
  js_value_t *argv[10];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 10);

  int32_t type;
  if (!bare_app_kit__read_int32(env, argv[0], "type", &type)) return NULL;

  double x;
  if (!bare_app_kit__read_double(env, argv[1], "x", &x)) return NULL;

  double y;
  if (!bare_app_kit__read_double(env, argv[2], "y", &y)) return NULL;

  int32_t modifier_flags;
  if (!bare_app_kit__read_int32(env, argv[3], "modifierFlags", &modifier_flags)) return NULL;

  double timestamp;
  if (!bare_app_kit__read_double(env, argv[4], "timestamp", &timestamp)) return NULL;

  int32_t window_number;
  if (!bare_app_kit__read_int32(env, argv[5], "windowNumber", &window_number)) return NULL;

  int32_t event_number;
  if (!bare_app_kit__read_int32(env, argv[7], "eventNumber", &event_number)) return NULL;

  int32_t click_count;
  if (!bare_app_kit__read_int32(env, argv[8], "clickCount", &click_count)) return NULL;

  double pressure;
  if (!bare_app_kit__read_double(env, argv[9], "pressure", &pressure)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    id context;
    if (!bare_app_kit__read_nullable_object(env, registry, argv[6], "context", [NSGraphicsContext class], &context)) return NULL;

    NSEvent *event = [NSEvent mouseEventWithType:(NSEventType) type
                                        location:NSMakePoint(x, y)
                                   modifierFlags:(NSEventModifierFlags) (uint32_t) modifier_flags
                                       timestamp:timestamp
                                    windowNumber:window_number
                                         context:context
                                     eventNumber:event_number
                                      clickCount:click_count
                                        pressure:pressure];

    result = bare_foundation_bridge(env, registry, event);
  }

  return result;
}

@interface BareEventMonitor : NSObject {
@public
  js_env_t *env;
  js_ref_t *handler;
  id monitor;
}

@end

@implementation BareEventMonitor

- (void)dealloc {
  int err;

  if (handler != NULL) {
    err = js_delete_reference(env, handler);
    assert(err == 0);
  }

  [monitor release];

  [super dealloc];
}

@end

// A handler that throws, or returns something other than an event or `null`,
// is reported as an uncaught exception, and the event passes through.
static NSEvent *
bare_app_kit__event_monitor_call(BareEventMonitor *handle, bare_foundation_registry_t *registry, NSEvent *event) {
  int err;

  js_env_t *env = handle->env;

  if (handle->handler == NULL) return event;

  NSEvent *result = event;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  js_value_t *fn;
  err = js_get_reference_value(env, handle->handler, &fn);
  assert(err == 0);

  js_value_t *global;
  err = js_get_global(env, &global);
  assert(err == 0);

  js_value_t *argv[1] = {bare_foundation_bridge(env, registry, event)};

  js_value_t *returned;
  err = js_call_function(env, global, fn, 1, argv, &returned);

  if (bare_app_kit__settle(env, err)) {
    js_value_type_t type;
    err = js_typeof(env, returned, &type);
    assert(err == 0);

    if (type == js_null) {
      result = nil;
    } else {
      void *object;
      if (bare_app_kit__answered(env, bare_foundation_read_type(env, registry, returned, "event", [NSEvent class], &object) == 0)) result = (__bridge NSEvent *) object;
    }
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return result;
}

static js_value_t *
bare_app_kit_event_add_local_monitor(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  int64_t mask;
  if (!bare_app_kit__read_int64(env, argv[0], "mask", &mask)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    BareEventMonitor *handle = [[[BareEventMonitor alloc] init] autorelease];

    handle->env = env;

    err = js_create_reference(env, argv[1], 1, &handle->handler);
    assert(err == 0);

    // The block keeps the handle alive until the monitor is removed.
    id monitor = [NSEvent addLocalMonitorForEventsMatchingMask:(NSEventMask) mask
                                                       handler:^NSEvent *(NSEvent *event) {
                                                         return bare_app_kit__event_monitor_call(handle, registry, event);
                                                       }];

    handle->monitor = [monitor retain];

    result = bare_foundation_bridge(env, registry, handle);
  }

  return result;
}

static js_value_t *
bare_app_kit_event_remove_monitor(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *object;
  if (bare_foundation_read_type(env, registry, argv[0], "monitor", [BareEventMonitor class], &object) < 0) return NULL;

  @autoreleasepool {
    BareEventMonitor *handle = (__bridge BareEventMonitor *) object;

    if (handle->monitor != nil) {
      [NSEvent removeMonitor:handle->monitor];

      [handle->monitor release];
      handle->monitor = nil;
    }

    if (handle->handler != NULL) {
      err = js_delete_reference(env, handle->handler);
      assert(err == 0);

      handle->handler = NULL;
    }
  }

  return NULL;
}
